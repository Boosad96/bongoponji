import { expect, it } from 'vitest';
import { anniversaryResult, parseDate, weddingResult } from '../src/lib/personal';
import { discoveryRange } from '../src/lib/discovery';
import { bengaliLabel, toBengali } from '../src/lib/bengali';

it('accepts civil numerals and rejects impossible, malformed and future origins', () => {
  expect(parseDate(' ২০২৪-০২-২৯ ')).toBe('2024-02-29');
  for (const bad of ['0000-01-01', '1983-02-29', '2026-02-30','2026-03-2','2026-03-15Z', '', '2027-01-01']) {
    const result = anniversaryResult(bad, '2026-06-01', true, false);
    expect(result.card).toBeUndefined();
    expect(result.reminder).toBeUndefined();
  }
});

it('preserves the Gregorian leap-day age boundary and explains civil coverage', () => {
  const eve = anniversaryResult('1992-02-29', '2026-02-28', true, false);
  expect(eve.text).toContain('সমর্থিত সীমার আগে');
  expect(eve.text).toContain('পূর্ণ বয়স ৩৩ বছর');
  expect(eve.reminder).toBe('2026-03-01');
  const day = anniversaryResult('1992-02-29', '2026-03-01', false, false);
  expect(day.text).toContain('পূর্ণ বয়স ৩৪ বছর');
  expect(day.reminder).toBeUndefined();
});

it('keeps both representations of the origin off personal cards', () => {
  const date = '2020-04-14';
  const result = anniversaryResult(date, '2027-04-13', true, false);
  expect(result.reminder).toBe('2027-04-14');
  expect(result.text).toContain(bengaliLabel(toBengali(date)!));
  expect(JSON.stringify(result.card)).not.toMatch(/2020|২০২০|১৪২৭|বৈশাখ|এপ্রিল/);
  expect(anniversaryResult(date, date, true, false).reminder).toBeUndefined();
  expect(anniversaryResult(date, '2027-04-13', true, true).text).toContain('পরের বার্ষিকী');
});

it('counts a user date in either direction without requiring Bengali coverage', () => {
  expect(weddingResult('2099-12-31', '2100-01-01').text).toContain('১ দিন আগে');
  expect(weddingResult('2100-01-01', '2099-12-31').text).toContain('আর ১ দিন');
  expect(weddingResult('2100-02-29', '2099-12-31').card).toBeUndefined();
});

it('selects a civil day, a Monday week across years, or a leap month in UTC', () => {
  expect(discoveryRange('all', '')).toBeNull();
  expect(discoveryRange('day', '2027-01-01')).toEqual({from:'2027-01-01',to:'2027-01-01'});
  expect(discoveryRange('week', '2027-01-03')).toEqual({from:'2026-12-28',to:'2027-01-03'});
  expect(discoveryRange('month', '2028-02-17')).toEqual({from:'2028-02-01',to:'2028-02-29'});
});
