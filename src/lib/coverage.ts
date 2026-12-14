import { toBengali, type Region } from './bengali';
import { verifiedDaily } from './daily';
import { dayNumber, isoDay } from './dates';
import { conflictDates, kolkata, originalApproval, tolerance } from './kolkata-policy.mjs';
import { verifiedElements } from './verified-elements';
import { verifiedFestivals } from './verified-festivals';
import { years } from './site';

export type CoverageStatus = 'VERIFIED' | 'RULE-BASED CIVIL' | 'PENDING' | 'CONFLICT' | 'UNSUPPORTED';
export type Correction = {
  date: string; field: string; previous: string; replacement: string; source: string; checked: string;
};
export const corrections: readonly Correction[] = [];

// A date names the local civil day. A conflict holds the entire dependent record.
export function dailyEvidence(date: string, city: string, region: Region) {
  // Invalid dates are rejected before looking up approved records.
  dayNumber(date);
  const supported = city === kolkata.location && region === kolkata.region;
  const daily = supported ? verifiedDaily(date, city, region) : null;
  const elements = daily && verifiedElements(date, city, region);
  const status: Exclude<CoverageStatus, 'RULE-BASED CIVIL'> = !supported ? 'UNSUPPORTED' : conflictDates.includes(date) ? 'CONFLICT'
    : daily ? 'VERIFIED' : 'PENDING';
  const referenceId = originalApproval(date)?.referenceId ?? daily?.evidence.review?.referenceId;
  return {
    date, city, region, status, daily, elements,
    provenance: daily && {
      observer: kolkata, convention: 'drik-sunrise', method: daily.method, engine: daily.engine,
      referenceId, ...daily.evidence, tolerance,
      corrections: corrections.filter(entry => entry.date === date),
    },
  };
}

type Counts = Record<CoverageStatus, number>;
const empty = (): Counts => ({ VERIFIED: 0, 'RULE-BASED CIVIL': 0, PENDING: 0, CONFLICT: 0, UNSUPPORTED: 0 });

export function coverageMonth(year: number, month: number) {
  const key = `${year}-${String(month).padStart(2, '0')}`;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const daily = empty(), elements = empty(), civil = empty(), solar = empty(), otherCities = empty();
  const first = dayNumber(key + '-01');
  for (let i = 0; i < days; i++) {
    const date = isoDay(first + i);
    const result = dailyEvidence(date, 'kolkata', 'west-bengal');
    daily[result.status]++;
    elements[result.elements ? 'VERIFIED' : result.status === 'CONFLICT' ? 'CONFLICT' : 'PENDING']++;
    civil[toBengali(date) ? 'RULE-BASED CIVIL' : 'UNSUPPORTED']++;
    solar.PENDING++;
    otherCities.UNSUPPORTED++;
  }
  // Observances are events. Missing observance dates cannot be allocated to a month.
  const observances = verifiedFestivals.filter(event => event.date.startsWith(key + '-')).length;
  return { key, year, month, days, daily, elements, civil, solar, otherCities, observances };
}

export function calendarCoverage() {
  return years.flatMap(year => Array.from({ length: 12 }, (_, i) => coverageMonth(year, i + 1)));
}
