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
