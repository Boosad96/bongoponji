import { bengaliLabel, months, toBengali, toGregorian } from './bengali';
import { bn, dayNumber, gregorianLabel, isoDay } from './dates';
import { gregorianMonths } from './site';
import { verifiedFestivals } from './verified-festivals';
import { wbHolidaySource, wbHolidays2026, type WbHoliday } from '../data/wb-holidays-2026';

export const differenceNote = 'পশ্চিমবঙ্গ ও বাংলাদেশে বাংলা তারিখ এক নিয়মে গণনা হয় না। বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জিতে নববর্ষ ১৪ এপ্রিল, এবং মাসের দিনসংখ্যা আগে থেকে ঠিক থাকে। পশ্চিমবঙ্গের সৌর বর্ষপঞ্জিতে মাস বদলায় সংক্রান্তিতে, তাই একই গ্রেগরিয়ান দিনে দুই অঞ্চলের বাংলা তারিখ এক দিন বা তার বেশি তফাত হতে পারে। এই পাতায় বাংলা তারিখ বাংলাদেশের নাগরিক নিয়মে। পশ্চিমবঙ্গের সৌর বর্ষপঞ্জির প্রকাশ অপেক্ষমাণ।';

const season = [
  'জানুয়ারিতে বাংলায় শীত।',
  'ফেব্রুয়ারিতে শীত কাটে, বসন্ত শুরু হয়।',
  'মার্চে বাংলায় বসন্ত।',
  'এপ্রিলে গ্রীষ্ম বাড়ে। বাংলাদেশের নাগরিক নববর্ষ এই মাসের ১৪ তারিখ।',
  'মে মাসে বাংলায় গ্রীষ্ম।',
  'জুনে বর্ষা নামতে শুরু করে।',
  'জুলাই মাসে বর্ষা।',
  'আগস্টেও বর্ষা থাকে।',
  'সেপ্টেম্বরে শরৎ শুরু হয়।',
  'অক্টোবরে বাংলায় শরৎ।',
  'নভেম্বরে হেমন্ত।',
  'ডিসেম্বরে হেমন্তের শেষে শীত আসে।',
];

const durgaDates = new Set(['2026-10-10', '2026-10-15', '2026-10-16', '2026-10-17', '2026-10-18', '2026-10-19', '2026-10-20', '2026-10-21']);
const noList = 'এই পরিসরে পশ্চিমবঙ্গ সরকারের ছুটির তালিকা এখনও যোগ করা হয়নি।';
const onMonthPages = '২০২৬ সালের পশ্চিমবঙ্গ সরকারের ছুটি সংশ্লিষ্ট ইংরেজি মাসের পাতায় আছে।';

export type DatedLine = { date: string; label: string; href?: string; detail?: string };
export type CalendarNote = {
  heading: string;
  intro: string;
  holidays: DatedLine[];
  observances: DatedLine[];
  emptyHolidays: string;
  showHolidaySource: boolean;
};

export function gregorianNote(year: number, month?: number): CalendarNote {
  const { start, end } = gregorianBounds(year, month);
  const startDate = toBengali(start);
  const endDate = toBengali(end);
  const days = dayNumber(end) - dayNumber(start) + 1;
  const span = startDate && endDate ? ` বাংলাদেশের নাগরিক বর্ষপঞ্জিতে ${month ? 'এই মাস শুরু হয়' : '১ জানুয়ারি'} ${bengaliLabel(startDate)}${month ? ' দিয়ে, শেষ হয়' : ', আর ৩১ ডিসেম্বর'} ${bengaliLabel(endDate)}${month ? ' দিয়ে।' : '।'}` : '';
  const intro = month
    ? `${gregorianMonths[month - 1]} ${bn(year)} মাসে ${bn(days)} দিন।${span} ${season[month - 1]}`
    : `${bn(year)} সালে ${bn(days)} দিন।${span}`;
  return note(intro, Boolean(month), start, end, month ? 'এই মাস' : 'এই বছর', year === 2026 && !month);
}

export function bengaliNote(year: number, month?: number): CalendarNote {
  const { start, end, count } = bengaliBounds(year, month);
  const intro = month
    ? `${months[month - 1]} ${bn(year)} বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জির মাস। ইংরেজি তারিখে এটি ${gregorianLabel(start)} থেকে ${gregorianLabel(end)}। মোট ${bn(count)} দিন।`
    : `বাংলা সন ${bn(year)} বাংলাদেশের সংশোধিত নাগরিক বর্ষপঞ্জিতে ${gregorianLabel(start)} থেকে ${gregorianLabel(end)} পর্যন্ত চলে।`;
  const overlaps2026 = start <= '2026-12-31' && end >= '2026-01-01';
  return note(intro, Boolean(month), start, end, month ? 'এই মাস' : 'এই বছর', !month && overlaps2026);
}

function note(intro: string, listHolidays: boolean, start: string, end: string, heading: string, pointAtMonths: boolean): CalendarNote {
  const holidays = listHolidays ? wbHolidays2026.filter(item => item.date >= start && item.date <= end).map(line) : [];
  const observances = verifiedFestivals.filter(item => item.date >= start && item.date <= end).map(item => ({
    date: item.date,
    label: item.title,
    href: `/festivals/${item.slug}/${item.date.slice(0, 4)}/`,
  }));
  return {
    heading, intro, holidays, observances,
    emptyHolidays: pointAtMonths ? onMonthPages : noList,
    showHolidaySource: holidays.length > 0,
  };
}

function line(holiday: WbHoliday): DatedLine {
  return {
    date: holiday.date,
    label: holiday.name,
    detail: holiday.detail,
    href: durgaDates.has(holiday.date) ? '/festivals/durga-puja/2026/' : undefined,
  };
}

export function gregorianBounds(year: number, month?: number) {
  if (!month) return { start: `${year}-01-01`, end: `${year}-12-31` };
  const start = `${year}-${String(month).padStart(2, '0')}-01`;
  const next = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10);
  return { start, end: isoDay(dayNumber(next) - 1) };
}

export function bengaliBounds(year: number, month?: number) {
  const monthNumbers = month ? [month] : [12];
  const endDays = monthNumbers.flatMap(item => Array.from({ length: 31 }, (_, index) => toGregorian({ year, month: item, day: index + 1 })));
  const end = endDays.filter((day): day is string => Boolean(day)).at(-1);
  const start = month ? endDays.find((day): day is string => Boolean(day)) : toGregorian({ year, month: 1, day: 1 });
  if (!start || !end) throw new Error(`Bengali year ${year} is outside the civil calendar`);
  const count = month ? endDays.filter(Boolean).length : dayNumber(end) - dayNumber(start) + 1;
  return { start, end, count };
}

export const holidaySource = wbHolidaySource;
