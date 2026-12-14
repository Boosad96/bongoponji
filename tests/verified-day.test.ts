import { expect, it } from 'vitest';
import { originalApproval } from '../src/lib/kolkata-policy.mjs';
import { verifiedKolkataDay, verifiedKolkataDays, verifiedMonths } from '../src/lib/verified-day';

const withheld = ['2026-09-01', '2026-11-26', '2026-12-04', '2026-12-09', '2026-12-15', '2026-12-27', '2027-01-31', '2027-04-21', '2027-04-30', '2027-08-05'];

it('publishes exactly the gated Kolkata days and withholds the conflict dates', () => {
  // Later approved daily rows may not yet have a separate element review.
  const all = verifiedKolkataDays();
  const days = all.filter(day => originalApproval(day.date));
  for (const day of all.filter(day => !originalApproval(day.date))) {
    expect(day.tithi).toMatch(/পক্ষ/);
    expect([day.nakshatra,day.yoga,day.karana]).toEqual(['','','']);
  }
  expect(days).toHaveLength(88);
  expect(days[0]?.date).toBe('2026-11-27');
  expect(days.at(-1)?.date).toBe('2027-04-20');
  for (const day of days) {
    expect(day.bengaliDate).toMatch(/\S/);
    expect(day.tithi).toMatch(/পক্ষ/);
    expect(day.nakshatra).toMatch(/\S/);
    expect(day.yoga).toMatch(/\S/);
    expect(day.karana).toMatch(/\S/);
  }
  for (const date of withheld) expect(verifiedKolkataDay(date)).toBeNull();
  const pushya = days.find(day => day.date === '2026-11-29');
  expect(pushya?.nakshatra).toBe('পুষ্যা');
  expect(pushya?.tithi).toContain('ষষ্ঠী');
  expect(days.some(day => day.tithi.includes('ষষ্ঠী'))).toBe(true);
  const originalMonths = verifiedMonths().filter(month => days.some(day =>
    day.date.startsWith(`${month.year}-${String(month.month).padStart(2, '0')}-`)));
  expect(originalMonths.map(month => `${month.year}-${month.month}`)).toEqual([
    '2026-11', '2026-12', '2027-1', '2027-2', '2027-3', '2027-4',
  ]);
});
