import { festivalChecked, verifiedFestivals } from './verified-festivals';

const encoder = new TextEncoder();

function icsText(value: string) {
  return value.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;');
}

function fold(line: string) {
  const parts: string[] = [];
  let chunk = '';
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (chunk && bytes + size > limit) {
      parts.push(chunk);
      chunk = char;
      bytes = size;
    } else {
      chunk += char;
      bytes += size;
    }
  }
  if (chunk) parts.push(chunk);
  return parts.map((part, index) => (index === 0 ? part : ` ${part}`)).join('\r\n');
}

function stamp(iso: string) {
  return `${iso.replaceAll('-', '')}T000000Z`;
}

export function verifiedCalendar(origin?: string) {
  const events = verifiedFestivals.map(festival => {
    const start = festival.date.replaceAll('-', '');
    const endDate = new Date(`${festival.date}T00:00:00Z`);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    const end = endDate.toISOString().slice(0, 10).replaceAll('-', '');
    const page = origin ? new URL(`/festivals/${festival.slug}/2027/`, origin).href : '';
    const description = [festival.bengaliDate, festival.calendar, festival.rule, festival.source, page].filter(Boolean).join(' ');
    return [
      'BEGIN:VEVENT',
      `UID:${festival.slug}-${festival.date}@bongoponji.com`,
      `DTSTAMP:${stamp(festivalChecked)}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${icsText(festival.title)}`,
      `DESCRIPTION:${icsText(description)}`,
      page ? `URL:${page}` : '',
      'END:VEVENT',
    ].filter(Boolean);
  });
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bongoponji//Verified observances//BN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:বঙ্গপঞ্জি · যাচাইকৃত উৎসব',
    ...events.flat(),
    'END:VCALENDAR',
  ];
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function verifiedFeed(origin?: string) {
  const updated = `${festivalChecked}T00:00:00Z`;
  const self = origin ? new URL('/feed.xml', origin).href : '';
  const entries = verifiedFestivals.map(festival => {
    const path = `/festivals/${festival.slug}/2027/`;
    const href = origin ? new URL(path, origin).href : path;
    return `<entry><title>${escapeXml(festival.title)} ২০২৭</title><link href="${escapeXml(href)}"/><id>${escapeXml(href)}</id><updated>${updated}</updated><summary>${escapeXml(`${festival.bengaliDate}। ${festival.rule}`)}</summary></entry>`;
  });
  if (origin) {
    const list = new URL('/holidays/2027/', origin).href;
    entries.unshift(`<entry><title>২০২৭ সালের যাচাইকৃত উৎসব</title><link href="${escapeXml(list)}"/><id>${escapeXml(list)}</id><updated>2026-12-01T00:00:00Z</updated><summary>যে উৎসব কলকাতার দৈনিক যাচাই পেরিয়েছে, শুধু সেগুলি।</summary></entry>`);
  }
  return `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>বঙ্গপঞ্জি</title><author><name>বঙ্গপঞ্জি</name></author>${self ? `<link rel="self" href="${escapeXml(self)}"/>` : ''}${origin ? `<link href="${escapeXml(origin)}"/>` : ''}<updated>${origin ? '2026-12-01T00:00:00Z' : updated}</updated><id>${escapeXml(self || 'urn:bongoponji:feed')}</id>${entries.join('')}</feed>`;
}
