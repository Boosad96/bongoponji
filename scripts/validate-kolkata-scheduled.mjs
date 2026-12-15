import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';
import { kolkataDailyCandidates } from './prepare-kolkata-sample.mjs';
import { acceptedDailyMethods, correctedDailyMethod } from '../src/lib/daily-methods.mjs';

import { approvedDailyEvidence, clearedReview, conflictDates, dailyEngine, originalApproval,
  pacUrl, tolerance, validMinute } from '../src/lib/kolkata-policy.mjs';

const root = new URL('../', import.meta.url);
const releaseFile = new URL('src/data/daily.v1.json', root);
const referenceFile = new URL('validation/approved-kolkata-references.json', root);
const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const iso = /^20\d{2}-\d{2}-\d{2}$/;
const dayMs = 86_400_000;
function civilDate(value) {
  if (typeof value !== 'string' || !iso.test(value)) return false;
  const instant = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(instant) && new Date(instant).toISOString().slice(0, 10) === value;
}

function reviewedReference(row, today) {
  if (!row || typeof row !== 'object') return false;
  const { tithi } = row;
  return clearedReview(row) && row.region === 'west-bengal' && row.timezone === 'Asia/Kolkata' &&
    civilDate(today) && civilDate(row.date) && civilDate(row.reviewedOn) && row.reviewedOn <= today &&
    row.location === 'kolkata' && row.status === 'REFERENCE_REVIEWED' &&
    row.reuse === 'comparison-only' && pacUrl(row.source) && pacUrl(row.horizonSource) &&
    typeof row.sunrise === 'string' && typeof row.sunset === 'string' &&
    clock.test(row.sunrise) && clock.test(row.sunset) && row.sunrise < row.sunset &&
    tithi && ['shukla', 'krishna'].includes(tithi.paksha) &&
    Number.isInteger(tithi.number) && tithi.number >= 1 && tithi.number <= 15 &&
    typeof tithi.endsAt === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00(?:\.000)?Z$/.test(tithi.endsAt) &&
    civilDate(tithi.endsAt.slice(0, 10)) && clock.test(tithi.endsAt.slice(11, 16)) &&
    Date.parse(tithi.endsAt) > Date.parse(`${row.date}T${row.sunrise}:00+05:30`) &&
    Date.parse(tithi.endsAt) < Date.parse(`${row.date}T${row.sunrise}:00+05:30`) + 2 * dayMs;
}

export function compareCandidate(candidate, reference, today) {
  if (conflictDates.includes(candidate?.date)) return 'WITHHELD_CONFLICT';
  if (!reference) return 'MISSING_REFERENCE';
  if (!candidate || !reviewedReference(reference, today) || candidate.engine !== dailyEngine ||
    !validMinute(candidate.value?.tithi?.endsAt) || candidate.date !== reference.date ||
    candidate.status !== 'PENDING_VERIFICATION' || !acceptedDailyMethods.includes(candidate.method) ||
    candidate.location !== 'kolkata' || candidate.region !== 'west-bengal') return 'INVALID_REFERENCE_OR_CANDIDATE';
  const actual = candidate.value;
  if (actual.sunrise !== reference.sunrise || actual.sunset !== reference.sunset) return 'HORIZON_MISMATCH';
  if (actual.tithi.paksha !== reference.tithi.paksha || actual.tithi.number !== reference.tithi.number) return 'TITHI_MISMATCH';
  const difference = Math.abs(Date.parse(actual.tithi.endsAt) - Date.parse(reference.tithi.endsAt));
  return Number.isFinite(difference) && difference <= tolerance.endMinutes * 60_000 ? 'PASSED' : 'TITHI_END_MISMATCH';
}

function datesInScope(scope) {
  if (!/^20\d{2}(?:-(?:0[1-9]|1[0-2]))?$/.test(scope)) throw new Error('Expected YYYY or YYYY-MM');
  const [year, month] = scope.split('-').map(Number);
  const start = Date.UTC(year, month ? month - 1 : 0, 1);
  const end = month ? Date.UTC(year, month, 1) : Date.UTC(year + 1, 0, 1);
  return Array.from({ length: (end - start) / dayMs }, (_, i) => new Date(start + i * dayMs).toISOString().slice(0, 10));
}

function reviewOf(reference) {
  const { date, referenceId, clearanceId, independent, publicStorage, outputReuse } = reference;
  return { date, referenceId, clearanceId, independent, publicStorage, outputReuse };
}

// Historical approvals have recorded folios but no redistributable comparison rows.
// Subsequent releases must still have a matching, reviewed manifest entry.
export function validateRelease(dataset, references, today) {
  if (dataset.schemaVersion !== 1 || !Array.isArray(dataset.records) || !Array.isArray(references)) {
    throw new Error('Unsupported dataset or reference format');
  }
  const indexed = new Map();
  for (const [i, row] of references.entries()) {
    if (!reviewedReference(row, today)) throw new Error(`Invalid or uncleared reference row ${i + 1}`);
    if (indexed.has(row.date)) throw new Error('Duplicate reference date ' + row.date);
    indexed.set(row.date, row);
  }
  const existing = new Map();
  for (const record of dataset.records) {
    const date = record.date;
    if (existing.has(date)) throw new Error('Duplicate approved date ' + date);
    if (!approvedDailyEvidence(record) || !civilDate(date) || !civilDate(record.evidence.checked) ||
        record.evidence.checked > today || !Number.isFinite(Date.parse(record.generatedAt))) {
      throw new Error('Unapproved or held release record ' + date);
    }
    const ref = indexed.get(date);
    if (!originalApproval(date)) {
      const evidence = record.evidence;
      if (!ref || ref.source !== evidence.source || ref.horizonSource !== evidence.horizonSource ||
          ref.reviewedOn > evidence.checked || ref.referenceId !== evidence.review.referenceId ||
          ref.clearanceId !== evidence.review.clearanceId) throw new Error('Missing or changed review for ' + date);
    }
    const [rebuilt] = kolkataDailyCandidates([date], record.method);
    if (rebuilt.engine !== record.engine || !isDeepStrictEqual(rebuilt.value, record.value)) {
      throw new Error('Existing record changed ' + date);
    }
    if (ref && compareCandidate(rebuilt, ref, today) !== 'PASSED') {
      throw new Error('Existing reference mismatch ' + date);
    }
    existing.set(date, record);
  }
  return { indexed, existing };
}

async function run() {
  const [scope, reportPath] = process.argv.slice(2);
  if (scope !== '--check-release' && !reportPath) throw new Error('Provide a validation report path');
  const today = new Date().toISOString().slice(0, 10);
  const dataset = JSON.parse(await readFile(releaseFile, 'utf8'));
  const references = JSON.parse(await readFile(referenceFile, 'utf8'));
  const { indexed, existing } = validateRelease(dataset, references, today);
  if (scope === '--check-release') {
    console.log(`Reproduced and checked release evidence for ${existing.size} Kolkata dates.`);
    return;
  }
  const stage = process.argv.includes('--stage');
  const decisions = [];
  const passed = [];
  for (const candidate of kolkataDailyCandidates(datesInScope(scope), correctedDailyMethod)) {
    const previous = existing.get(candidate.date);
    const reference = indexed.get(candidate.date);
    let status = compareCandidate(candidate, reference, today);
    if (previous) {
      status = reference ? 'EXISTING_REFERENCE_RECHECKED' : 'EXISTING_REPRODUCED';
    } else if (status === 'PASSED') {
      passed.push({
        ...candidate,
        status: 'VERIFIED',
        evidence: {
          source: reference.source, horizonSource: reference.horizonSource, checked: today,
          redistribution: 'cleared', origin: 'independent-computation', review: reviewOf(reference),
        },
      });
    }
    decisions.push([candidate.date, status]);
  }
  const staged = stage ? passed : [];
  const counts = Object.groupBy(decisions, ([, status]) => status);
  await writeFile(reportPath, [
    '# Kolkata calendar validation', '',
    `Scope: ${scope}. Candidates: ${decisions.length}. Staged: ${staged.length}.`,
    stage ? 'Staging enabled. Publication requires all downstream checks.' : 'Report only. No release file written.',
    'Missing references, conflicts and comparison mismatches cannot promote a date.',
    'Existing records without a current reference were checked for reproducibility. The workflow records the push outcome separately.', '',
    ...Object.entries(counts).map(([status, rows]) => `- ${status}: ${rows.length}`), '',
    '| Date | Result |', '| --- | --- |',
    ...decisions.map(([date, status]) => `| ${date} | ${status} |`), '',
  ].join('\n'));
  if (staged.length) {
    dataset.records.push(...staged);
    dataset.records.sort((a, b) => a.date.localeCompare(b.date));
    validateRelease(dataset, references, today);
    await writeFile(releaseFile, JSON.stringify(dataset, null, 2) + '\n');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await run();
  } catch (error) {
    if (process.argv[3]) {
      const message = error instanceof SyntaxError ? 'Invalid JSON input' : error.message;
      await appendFile(process.argv[3], '\nValidation failed. No approval may be published. ' + message + '\n');
    }
    if (error instanceof SyntaxError) throw new Error('Invalid calendar dataset or reference JSON');
    throw error;
  }
}
