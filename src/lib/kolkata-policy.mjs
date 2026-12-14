// Shared by the offline verifier and the public readers. No reference values here.
import { correctedDailyMethod, legacyDailyMethod } from './daily-methods.mjs';

export const kolkata = Object.freeze({
  location: 'kolkata', region: 'west-bengal', timezone: 'Asia/Kolkata',
  latitude: 22.5726, longitude: 88.3639, elevation: 0,
});
export const dailyEngine = 'astronomy-engine@2.1.19';
export const conflictDates = Object.freeze(['2026-12-09', '2027-01-31', '2027-08-05']);
export const tolerance = Object.freeze({ sunriseMinutes: 0, sunsetMinutes: 0, sameSunriseTithi: true, endMinutes: 1 });
const pac = 'https://packolkata.imd.gov.in';

// Date-specific approvals in VALIDATION_REPORT.md. Gaps are deliberate.
// Keep this independent of the values and status flags in the release files.
const original = new Map();
function approved(month, method, days) {
  for (const day of days.split(' ')) original.set(month + '-' + day, method);
}
approved('2026-11', legacyDailyMethod, '27 28 29 30');
approved('2026-12', legacyDailyMethod, '01 02 03 05 06 07 08 10 11 13 14 16 17 18 19 20 21 22 23 24 25 26 28 30 31');
approved('2026-12', correctedDailyMethod, '12 29');
approved('2027-01', legacyDailyMethod, '02 03 06 08 09 11 12 14 15 16 18 19 22 25 28 29');
approved('2027-01', correctedDailyMethod, '01 05 10 13 21 23 26');
approved('2027-02', correctedDailyMethod, '01 03 04 09 11 13 14 16 17 20 22 24 26 27 28');
approved('2027-03', correctedDailyMethod, '01 05 06 07 13 15 16 17 18');
approved('2027-04', correctedDailyMethod, '01 02 03 04 05 13 14 15 16 20');

export function originalApproval(date) {
  const method = original.get(date);
  if (!method || conflictDates.includes(date)) return null;
  const archive = date >= '2027-03-22';
  const folio = date <= '2026-12-21' ? 'agrahayana' : date <= '2027-01-20' ? 'pausha'
    : date <= '2027-02-19' ? 'magha' : 'phalguna';
  const source = archive ? pac + '/download/EnglishRP2627.zip' : pac + '/panchang/en/' + folio;
  return {
    method, source, horizonSource: archive ? source : pac + '/panchang/en/tables',
    referenceId: archive ? 'PAC 2026–27 · Chaitra 1949 · pp. 98–104, 117' : 'PAC 2026–27 · ' + folio + ' · tables',
    checked: '2026-11-27',
  };
}

export function pacUrl(value) {
  return typeof value === 'string' &&
    /^https:\/\/packolkata\.imd\.gov\.in\/(?:panchang|download)\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*(?:\.(?:pdf|zip))?$/.test(value);
}

export function validMinute(value) {
  if (typeof value !== 'string' || !/^20\d\d-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:00(?:\.000)?(?:Z|\+05:30)$/.test(value)) return false;
  const day = new Date(value.slice(0, 10) + 'T00:00Z');
  return Number.isFinite(+day) && day.toISOString().startsWith(value.slice(0, 10));
}

// Comparison rights alone never confer permission to store or publish a row.
export function clearedReview(row) {
  return row?.independent === true && row.publicStorage === 'cleared' && row.outputReuse === 'cleared' &&
    [row.referenceId, row.clearanceId].every(id => typeof id === 'string' && id.trim() && id.length <= 200);
}

export function approvedDailyEvidence(record) {
  const { evidence, date, method } = record;
  if (conflictDates.includes(date) || record.location !== kolkata.location || record.region !== kolkata.region ||
      record.engine !== dailyEngine || record.status !== 'VERIFIED' ||
      evidence?.origin !== 'independent-computation' || evidence.redistribution !== 'cleared') return false;
  const prior = originalApproval(date);
  if (prior) return method === prior.method && evidence.checked === prior.checked &&
    evidence.source === prior.source && evidence.horizonSource === prior.horizonSource;
  return method === correctedDailyMethod && pacUrl(evidence.source) && pacUrl(evidence.horizonSource) &&
    clearedReview(evidence.review) && evidence.review.date === date;
}
