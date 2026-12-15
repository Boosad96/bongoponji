import { months, toBengali, toGregorian } from './bengali';
import { monthWeeks } from './calendar-view';
import { bn, gregorianLabel } from './dates';
import { gregorianMonths } from './site';
import { sheet } from './canvas';

export interface Period { year: number; month?: number; bengali: boolean }
export interface Overlay { title: string; date: string }
export function calendarSheet({ year, month, bengali }: Period, approved: Overlay[]) {
  const names = bengali ? months : gregorianMonths;
  const title = (month ? names[month - 1] + ' ' : '') + bn(year) + (bengali ? ' বঙ্গাব্দ' : ' খ্রিষ্টাব্দ');
  const panels = (month ? [month] : Array.from({ length: 12 }, (_, i) => i + 1)).map(m => {
    const dates = bengali
      ? Array.from({length:31}, (_,i) => toGregorian({year, month:m, day:i+1})).filter((iso): iso is string => !!iso)
      : monthWeeks(year, m, 'bangladesh').flat().flatMap(day => day ? [day.iso] : []);
    if (!dates.length) throw new RangeError('Outside calendar coverage');
    return { name: names[m-1], dates, offset: new Date(dates[0]).getUTCDay() };
  });
  const dates = panels.flatMap(panel => panel.dates);
  const coverage = gregorianLabel(dates[0]) + ' – ' + gregorianLabel(dates.at(-1)!);
  const events = approved.filter(event => dates.includes(event.date));
  return { title, panels, coverage, events, bengali };
}

const weekdays = ['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'];

export async function calendarCanvas(model: ReturnType<typeof calendarSheet>, ink: boolean, overlay: boolean, mobile: boolean) {
  const { title, panels, coverage, events, bengali } = model;
  const annual = panels.length === 12;
  const { canvas, ctx, label } = await sheet(mobile ? 1080 : 1860, mobile ? 1920 : 2631, ink ? '#fff' : '#fffaf0');
  // One logical A4 grid. Leave extra room for the lock screen clock on phones.
  const scale = canvas.width / 1240;
  ctx.scale(scale, scale);
  if (mobile) ctx.translate(0, 320);
  const accent = ink ? '#151515' : '#841e3e';
  const dark = ink ? '#222' : '#2e1c27';
  const fine = ink ? '#666' : '#735245';
  const rule = (y: number) => {
    ctx.fillStyle = accent;
    ctx.fillRect(62, y, 1116, 3);
  };
  label('বঙ্গপঞ্জি', 62, 68, 34, accent, 320);
  label(title, 62, 146, 66, dark, 720);
  label(coverage, 790, 148, 24, fine, 386);
  rule(208);
  const wide = annual ? 356 : 1116;
  const cell = wide / 7;
  const weeks = Math.ceil((panels[0].dates.length + panels[0].offset) / 7);
  const high = annual ? 38 : 1008 / weeks;
  for (const [i, panel] of panels.entries()) {
    const left = 62 + (i % 3) * 380;
    const top = 253 + Math.floor(i / 3) * 313;
    if (annual) label(panel.name, left, top, 30, accent, wide);
    const start = top + (annual ? 59 : 52);
    for (const [column, name] of weekdays.entries()) {
      label(name, left + (column + .5) * cell, start - (annual ? 27 : 41), annual ? 18 : 32, fine, cell - 4, true);
    }
    for (const [index, date] of panel.dates.entries()) {
      const pos = index + panel.offset;
      const x = left + (pos % 7 + .5) * cell;
      const y = start + (Math.floor(pos / 7) + .5) * high;
      const marked = overlay && events.some(event => event.date === date);
      if (marked || !annual) {
        ctx.strokeStyle = marked ? accent : '#b8aaa0';
        ctx.lineWidth = marked ? 3 : 1;
        ctx.strokeRect(x - cell/2 + 2, y - high/2 + 2, cell - 4, high - 4);
      }
      label(bn(index+1), x, y - (annual ? 0 : 19), annual ? 25 : 58, marked ? accent : dark, cell - 8, true);
      if (!annual) {
        const other = bengali ? bn(Number(date.slice(8))) + ' ' + gregorianMonths[Number(date.slice(5,7))-1] : civilDay(date);
        label(other, x, y + 42, 24, fine, cell - 12, true);
      }
    }
  }
  if (!annual) label(bengali ? 'ছোট অঙ্কে গ্রেগরিয়ান তারিখ' : 'ছোট অঙ্কে বাংলাদেশের নাগরিক তারিখ', 62, 1364, 28, fine, 1116);
  rule(1450);
  label(bengali || !annual ? 'বাংলাদেশ · বাংলা একাডেমির সংশোধিত নাগরিক বর্ষপঞ্জি (২০১৯) ও গ্রেগরিয়ান তারিখ'
    : 'গ্রেগরিয়ান নাগরিক বর্ষপঞ্জি · বাংলাদেশের নাগরিক তারিখের জন্য মাসের পাতা দেখুন', 62, 1502, 27, dark, 1116);
  label('সূত্র · বঙ্গপঞ্জি / গণনাপদ্ধতি' + (bengali || !annual ? ' · বাংলাদেশ শিক্ষক বাতায়ন, নিবন্ধ ৫৯৩২৮৩' : ''), 62, 1550, 24, fine, 1116);
  if (overlay) {
    label('গাঢ় বর্ডার · পশ্চিমবঙ্গের যাচাইকৃত উৎসব · আংশিক তালিকা · সূত্র বঙ্গপঞ্জির উৎসব পাতা', 62, 1610, 25, accent, 1116);
    label(events.map(e => e.title + ' · ' + gregorianLabel(e.date)).join('   /   ') || 'এই সময়ে প্রকাশিত উৎসব নেই', 62, 1662, 26, dark, 1116);
  }
  return canvas;
}

function civilDay(date: string) {
  const value = toBengali(date);
  if (!value) throw new RangeError('Outside civil coverage');
  return bn(value.day) + ' ' + months[value.month-1];
}
