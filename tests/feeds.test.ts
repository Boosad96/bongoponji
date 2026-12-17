import { expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { verifiedDaily } from '../src/lib/daily';
import { conflictDates } from '../src/lib/kolkata-policy.mjs';
import { verifiedKolkataDays } from '../src/lib/verified-day';
import { verifiedElements } from '../src/lib/verified-elements';
import { kolkataPanjikaCalendar, verifiedCalendar, verifiedFeed } from '../src/lib/feeds';
import { verifiedFestivals } from '../src/lib/verified-festivals';

it('publishes only the verified observances in the calendar file', () => {
  const ics = verifiedCalendar('https://bongoponji.example/');
  expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
  expect(ics.split('BEGIN:VEVENT').length - 1).toBe(verifiedFestivals.length);
  expect(ics).toContain('DTSTART;VALUE=DATE:20270211');
  expect(ics).toContain('DTSTART;VALUE=DATE:20270306');
  expect(ics).toContain('DTSTART;VALUE=DATE:20270415');
  expect(ics).not.toContain('20261017');
  expect(ics).not.toMatch(/DTSTART:\d{8}T/);
  expect(ics).toContain('https://bongoponji.example/festivals/saraswati-puja/2027/');
});

it('keeps ritual dates that failed the gate out of the feed', () => {
  const feed = verifiedFeed('https://bongoponji.example/');
  expect(feed).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');
  expect(feed).toContain('<author><name>বঙ্গপঞ্জি</name></author>');
  expect(feed.match(/<author>/g)?.length).toBe(1);
  expect(feed).toContain('https://bongoponji.example/holidays/2027/');
  expect(feed.match(/<entry>/g)?.length).toBe(verifiedFestivals.length + 1);
  expect(feed).not.toContain('durga-puja');
  expect(feed).not.toContain('2026-10-17');
});

it('labels partial coverage and preserves stable IDs, one-day intervals and UTF-8 folds', () => {
  const calendar = verifiedCalendar('https://bongoponji.com');
  expect(calendar.endsWith('END:VCALENDAR\r\n')).toBe(true);
  for (const line of calendar.split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  const unfolded = calendar.replaceAll('\r\n ', '');
  expect(unfolded).toContain('পূর্ণ তালিকা বা পূজার সময় নয়');
  for (const origin of [undefined, 'https://bongoponji.com']) {
    const feed = verifiedFeed(origin);
    expect(feed).toContain('পূর্ণ তালিকা বা পূজার সময় নয়');
    const ids = [...feed.matchAll(/<id>([^<]+)<\/id>/g)].map(match => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const {slug, date} of verifiedFestivals) {
      const end = new Date(Date.parse(date) + 86400000).toISOString().slice(0,10);
      expect(unfolded).toContain('UID:' + slug + '-' + date + '@bongoponji.com');
      expect(unfolded).toContain('DTSTART;VALUE=DATE:' + date.replaceAll('-','') +
        '\r\nDTEND;VALUE=DATE:' + end.replaceAll('-',''));
      expect(ids).toContain('https://bongoponji.com/festivals/' + slug + '/2027/');
      expect(feed).toContain(date + ' · সারাদিন');
    }
  }
});

it('keeps the existing three-event West Bengal subscription byte-for-byte stable', () => {
  expect(createHash('sha256').update(verifiedCalendar('https://bongoponji.com')).digest('hex'))
    .toBe('3ae55869e4097ea30e1229a5119fdeec2d86517ce584125a08f9cc6261c8fee3');
});

it('uses CRLF, UTF-8 byte folding and daily publication hints for Kolkata', () => {
  const calendar = kolkataPanjikaCalendar();
  expect(calendar).toBe(kolkataPanjikaCalendar('https://bongoponji.com/'));
  expect(calendar).toMatch(/^BEGIN:VCALENDAR\r\n/);
  expect(calendar).toMatch(/END:VCALENDAR\r\n$/);
  expect(calendar.replaceAll('\r\n', '')).not.toMatch(/[\r\n]/);
  for (const line of calendar.split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  const unfolded = calendar.replaceAll('\r\n ', '');
  for (const field of ['METHOD:PUBLISH', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
    'X-WR-CALNAME:বঙ্গপঞ্জি', 'X-WR-CALDESC:আংশিক তালিকা']) expect(unfolded).toContain(field);
  expect(unfolded).not.toMatch(/durga-puja|দুর্গাপূজা|muhurat|20261017|RRULE:|DTSTART:|DTSTART;TZID=/i);
  for (const date of conflictDates) {
    expect(unfolded).not.toContain('DTSTART;VALUE=DATE:' + date.replaceAll('-', ''));
    expect(unfolded).not.toContain('panjika-kolkata-' + date);
  }
});

it('publishes one all-day observation per verified Kolkata day with only approved elements', () => {
  const days = verifiedKolkataDays();
  const unfolded = kolkataPanjikaCalendar().replaceAll('\r\n ', '');
  const events = [...unfolded.matchAll(/BEGIN:VEVENT\r\n([\s\S]+?)\r\nEND:VEVENT/g)].map(match => match[1]);
  expect(events).toHaveLength(days.length);
  expect(new Set(events.map(event => event.match(/^UID:.+$/m)?.[0])).size).toBe(days.length);
  for (const [i, day] of days.entries()) {
    const record = verifiedDaily(day.date, 'kolkata', 'west-bengal')!;
    const elements = verifiedElements(day.date, 'kolkata', 'west-bengal')?.value;
    const event = events[i];
    const end = new Date(Date.parse(day.date) + 86400000).toISOString().slice(0, 10);
    const page = 'https://bongoponji.com/panjika/today/?city=kolkata&region=west-bengal&date=' + day.date;
    expect(event.split('\r\n')).toEqual([
      'UID:panjika-kolkata-' + day.date + '@bongoponji.com',
      'DTSTAMP:' + record.evidence.checked.replaceAll('-', '') + 'T000000Z',
      'DTSTART;VALUE=DATE:' + day.date.replaceAll('-', ''),
      'DTEND;VALUE=DATE:' + end.replaceAll('-', ''),
      'SUMMARY:কলকাতায় সূর্যোদয়ে তিথি: ' + day.tithi,
      expect.stringContaining('এটি উপবাস বা পূজার তারিখ নয়।'),
      'URL:' + page,
    ]);
    const description = event.split('\r\n').find(line => line.startsWith('DESCRIPTION:'))!;
    expect(description).toContain('সূত্র: ' + page);
    for (const [field, label] of [['nakshatra', 'নক্ষত্র'], ['yoga', 'যোগ'], ['karana', 'করণ']] as const) {
      if (elements) expect(description).toContain(label + ': ' + elements[field].label);
      else expect(description).not.toContain(label + ':');
    }
  }
});
