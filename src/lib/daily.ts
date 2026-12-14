import dataset from '../data/daily.v1.json';
import { type Region } from './bengali';
import { DAY_MS } from './dates';
import { published, type RecordEnvelope } from './publication';

import { approvedDailyEvidence, dailyEngine, validMinute } from './kolkata-policy.mjs';
export { legacyDailyMethod as dailyMethod } from './daily-methods.mjs';
export { dailyEngine };
type Tithi = { paksha: string; number: number; endsAt: string };
type DailyValues = { sunrise: string; sunset: string; tithi?: Tithi };
const localClock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
type DailyRecord = RecordEnvelope<DailyValues>;
const records: DailyRecord[] = dataset.records.map(record => ({
  ...record, evidence: record.evidence as RecordEnvelope<DailyValues>['evidence'], status: record.status as RecordEnvelope<DailyValues>['status'],
}));

export function verifiedDaily(
  date: string,
  location: string,
  region: Region,
  candidates = records,
) {
  if (dataset.schemaVersion !== 1) return null;
  const matches = candidates.filter(row => row.date === date && row.location === location && row.region === region);
  if (matches.length !== 1) return null;
  const [record] = matches;
  if (!approvedDailyEvidence(record) || !published(record, {
    date, location, region, method: record.method, engine: dailyEngine,
  })) return null;
  const { sunrise, sunset, tithi } = record.value ?? {};
  if (typeof sunrise !== 'string' || typeof sunset !== 'string' || !localClock.test(sunrise) || !localClock.test(sunset) || sunrise >= sunset) return null;
  if (!tithi) return null;
  if (!['shukla','krishna'].includes(tithi.paksha) || !Number.isInteger(tithi.number) ||
      tithi.number < 1 || tithi.number > 15 || !validMinute(tithi.endsAt)) return null;
  const elapsed = Date.parse(tithi.endsAt) - Date.parse(`${date}T${sunrise}:00+05:30`);
  if (elapsed <= 0 || elapsed >= 2 * DAY_MS) return null;
  return record;
}
