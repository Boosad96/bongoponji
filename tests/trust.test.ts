import { expect, it } from 'vitest';
import { breadcrumbs } from '../src/lib/breadcrumbs';
import { bengaliBounds, gregorianBounds } from '../src/lib/calendar-copy';
import { publicEmail } from '../src/lib/site';
import { indexablePaths, pages } from '../src/lib/routes';
import { durgaPujaDates, wbHolidays2026 } from '../src/data/wb-holidays-2026';

it('publishes the domain mailbox', () => {
  expect(publicEmail).toBe('hello@bongoponji.com');
});

it('opens the daily and festival hubs and keeps empty rites closed', () => {
  for (const path of ['/panjika/today/', '/panjika/tomorrow/', '/festivals/', '/festivals/2026/', '/festivals/2027/', '/festivals/durga-puja/2026/']) {
    expect(indexablePaths).toContain(path);
  }
  for (const path of ['/muhurat/marriage/2027/', '/widgets/', '/corrections/', '/today/']) {
    expect(indexablePaths).not.toContain(path);
  }
  expect(pages.find(page => page.slug === 'muhurat/marriage/2027')?.noindex).toBe(true);
  expect(pages.find(page => page.slug === 'festivals/durga-puja/2027')?.noindex).toBe(true);
});

it('gives every breadcrumb a name', () => {
  const samples: [string, string, Array<string | undefined>][] = [
    ['/about/', 'বঙ্গপঞ্জির পরিচয়', ['/', undefined]],
    ['/calendar/2027/', 'ক্যালেন্ডার ২০২৭', ['/', '/calendar/', undefined]],
    ['/calendar/2026/december/', 'ডিসেম্বর ২০২৬ ক্যালেন্ডার', ['/', '/calendar/', '/calendar/2026/', undefined]],
    ['/festivals/durga-puja/2026/', 'দুর্গাপূজা ২০২৬', ['/', '/festivals/', '/festivals/2026/', undefined]],
  ];
  for (const [path, title, hrefs] of samples) {
    const crumbs = breadcrumbs(path, title);
    expect(crumbs.map(crumb => crumb.href)).toEqual(hrefs);
    for (const crumb of crumbs) expect(crumb.name.trim().length).toBeGreaterThan(0);
  }
});

it('checks cited 2026 holiday weekdays and withholds 1 December', () => {
  for (const holiday of wbHolidays2026) {
    const weekday = new Date(`${holiday.date}T00:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
    expect(weekday, holiday.date).toBe(holiday.weekday);
  }
  expect(durgaPujaDates.eventStart).toBe('2026-10-17');
  expect(durgaPujaDates.eventEnd).toBe('2026-10-21');
  expect(wbHolidays2026.some(holiday => holiday.date === '2026-12-01')).toBe(false);
});

it('uses the real length of a leap February and the civil Bengali year', () => {
  expect(gregorianBounds(2028, 2)).toEqual({ start: '2028-02-01', end: '2028-02-29' });
  expect(bengaliBounds(1433).start).toBe('2026-04-14');
});
