import { expect, it } from 'vitest';
import { dailyCard, festivalCard } from '../src/lib/cards';
import { dayNumber } from '../src/lib/dates';
import { calendarSheet } from '../src/lib/studio';
import { bdYears, years } from '../src/lib/site';
import { verifiedFestivals } from '../src/lib/verified-festivals';
import { conflictDates } from '../src/lib/kolkata-policy.mjs';
import { normalizeSearch } from '../src/lib/search';

it('normalizes Bengali combining characters, digits and invisible separators', () => {
  expect(normalizeSearch('প\u200dয়লা  ২০২৭')).toEqual(normalizeSearch('পয়লা-2027'.normalize('NFD')));
  expect(normalizeSearch('AJKER-TITHI')).toBe('ajker tithi');
});

it('reserves public card keys for matching approved records', () => {
  for (const date of [...conflictDates, '2026-12-04']) {
    const card = dailyCard(date, 'kolkata', 'কলকাতা', 'west-bengal');
    expect(card.key).toBeUndefined();
    expect(card.subtitle).toBe('গ্রেগরিয়ান বর্ষপঞ্জি');
  }
  const date = '2027-01-01';
  expect(dailyCard(date, 'kolkata', 'কলকাতা', 'west-bengal').key).toBe('v1-2027-01-01-v2');
  expect(dailyCard(date, 'howrah', 'হাওড়া', 'west-bengal').key).toBeUndefined();
  const civil = dailyCard(date, 'kolkata', 'কলকাতা', 'bangladesh');
  expect(civil.key).toBeUndefined();
  expect(civil.note).toContain('নিয়মভিত্তিক');
  expect(verifiedFestivals.map(festivalCard)).toHaveLength(3);
});

it('covers every civil day once and uses only in-period approved overlays', () => {
  for (const year of [...years, ...bdYears]) {
    const bengali = bdYears.includes(year);
    const annual = calendarSheet({ year, bengali }, verifiedFestivals);
    const dates = annual.panels.flatMap(p => p.dates);
    expect(dates.length).toBe(year === 2028 || year === 1434 ? 366 : 365);
    for (const [i, date] of dates.entries()) expect(dayNumber(date)).toBe(dayNumber(dates[0]) + i);
    for (const [i, panel] of annual.panels.entries()) {
      const month = calendarSheet({ year, bengali, month: i+1 }, verifiedFestivals);
      expect(month.panels).toEqual([panel]);
      expect(month.events).toEqual(verifiedFestivals.filter(e => panel.dates.includes(e.date)));
      expect(panel.offset).toBe(new Date(panel.dates[0]).getUTCDay());
      expect(panel.offset + panel.dates.length).toBeLessThanOrEqual(42);
    }
  }
});
