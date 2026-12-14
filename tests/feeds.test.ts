import { expect, it } from 'vitest';
import { verifiedCalendar, verifiedFeed } from '../src/lib/feeds';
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
