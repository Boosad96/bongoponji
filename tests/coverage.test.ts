import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import dataset from '../src/data/daily.v1.json';
import { calendarCoverage, coverageMonth, dailyEvidence } from '../src/lib/coverage';
import { verifiedDaily } from '../src/lib/daily';
import { verifiedElements } from '../src/lib/verified-elements';
import { approvedObservance, verifiedFestivals } from '../src/lib/verified-festivals';
import { conflictDates, originalApproval } from '../src/lib/kolkata-policy.mjs';
import { toBengali, toGregorian } from '../src/lib/bengali';
import { cityNames } from '../src/lib/site';
import { validateRelease } from '../scripts/validate-kolkata-scheduled.mjs';

// These digests are from the Phase B checkpoint, including its five inline element records.
const digest = (rows: unknown) => createHash('sha256').update(JSON.stringify(rows)).digest('hex');
it('retains the exact approved daily records, method versions, element labels and transitions', () => {
  const rows = dataset.records.filter(row => originalApproval(row.date));
  expect(digest(rows)).toBe('f4a18d212fe7d8fb4a8b80cf336e560068e5481881e804bbbbd06f8fb96a7d75');
  const elements = rows.map(({date}) => ({ date, ...verifiedElements(date, 'kolkata', 'west-bengal')?.value }));
  expect(digest(elements)).toBe('7a26a8fb4dfdd2e07c66e87289b7a25abdaea1a57dbf30d6254a67e8d4ab7f8b');
});

const first = verifiedDaily('2026-11-27', 'kolkata', 'west-bengal')!;
it('rejects an asserted approval on every conflict date and blocks dependent fields', () => {
  expect(conflictDates).toEqual(['2026-12-09','2027-01-31','2027-08-05']);
  for (const date of conflictDates) {
    const record = { ...first, date };
    expect(verifiedDaily(date, 'kolkata', 'west-bengal', [record])).toBeNull();
    expect(dailyEvidence(date, 'kolkata', 'west-bengal')).toMatchObject({
      status:'CONFLICT', daily:null, elements:null, provenance:null,
    });
    expect(() => validateRelease({schemaVersion:1, records:[record]}, [], '2026-12-14')).toThrow(/held/);
    expect(toBengali(date)).not.toBeNull();
  }
});

it('fails closed for ambiguous, altered or unsupported approvals', () => {
  const read = (record: typeof first) => verifiedDaily(first.date, 'kolkata', 'west-bengal', [record]);
  expect(read({...first, method:'drik-sunrise-tithi-v2'})).toBeNull();
  expect(read({...first, evidence:{...first.evidence, horizonSource:undefined}})).toBeNull();
  expect(read({...first, evidence:{...first.evidence, source:'https://example.org/'}})).toBeNull();
  expect(verifiedDaily(first.date,'kolkata','west-bengal',[first,{...first,status:'CONFLICTING'}])).toBeNull();
  for (const endsAt of ['2026-11-27T04:20','2026-11-26T22:00:00Z','2026-11-30T00:00:00Z']) {
    expect(read({...first,value:{...first.value,tithi:{...first.value.tithi!,endsAt}}})).toBeNull();
  }
  const changed = {...first,value:{...first.value,sunrise:first.value.sunset}};
  expect(() => validateRelease({schemaVersion:1,records:[changed]}, [], '2026-12-14')).toThrow(/changed/);
  for (const [city] of cityNames) {
    for (const region of ['west-bengal','bangladesh'] as const) {
      if (city === 'kolkata' && region === 'west-bengal') continue;
      expect(dailyEvidence(first.date, city, region)).toMatchObject({
        status:'UNSUPPORTED', daily:null, elements:null, provenance:null,
      });
      expect(verifiedDaily(first.date, city, region, [{...first,location:city,region}])).toBeNull();
    }
  }
});

it('distinguishes individual festival approvals from other verified Kolkata days', () => {
  const [a,b] = verifiedFestivals;
  expect(approvedObservance(a)).toBe(true);
  expect(approvedObservance({...a,date:b.date})).toBe(false);
  expect(approvedObservance({...a,source:'https://example.org'})).toBe(false);
  expect(approvedObservance({...a,slug:'kali-puja'})).toBe(false);
});

it('does not extrapolate the civil rule at either end or invent leap days', () => {
  for (const date of ['2019-10-16','2028-02-29','2099-12-31']) {
    expect(toGregorian(toBengali(date)!)).toBe(date);
  }
  expect(toBengali('2100-01-01')).toBeNull();
  expect(toGregorian({year:1426,month:6,day:31})).toBe('2019-10-16');
  expect(toGregorian({year:1426,month:6,day:30})).toBeNull();
  expect(toGregorian({year:1506,month:12,day:1})).toBeNull();
  expect(() => dailyEvidence('2027-02-29','kolkata','west-bengal')).toThrow();
  expect(coverageMonth(2019,10).civil).toMatchObject({'RULE-BASED CIVIL':16, UNSUPPORTED:15});
});

it('accounts for every day in each published month without double-counting held dates', () => {
  const months = calendarCoverage();
  const csv = ['month,region,location,field,VERIFIED,RULE-BASED CIVIL,PENDING,CONFLICT,UNSUPPORTED'];
  for (const month of months) {
    const rows = [
      ...['sunrise','sunset','sunrise_tithi','tithi_end'].map(field =>
        ['west-bengal','kolkata',field,month.daily] as const),
      ...['nakshatra','nakshatra_end','yoga','yoga_end','karana','karana_end'].map(field =>
        ['west-bengal','kolkata',field,month.elements] as const),
      ['west-bengal','all','daily_solar_date',month.solar],
      ['bangladesh','all','revised_civil_date',month.civil],
      ['west-bengal','each_other_city','local_panchang',month.otherCities],
      ['bangladesh','each_city','local_panchang',month.otherCities],
    ] as const;
    for (const [region,location,field,counts] of rows) {
      expect(Object.values(counts).reduce((a,b) => a+b, 0)).toBe(month.days);
      csv.push([month.key,region,location,field,counts.VERIFIED,counts['RULE-BASED CIVIL'],
        counts.PENDING,counts.CONFLICT,counts.UNSUPPORTED].join(','));
    }
  }
  expect(months).toHaveLength(60);
  expect(months.reduce((n,row)=>n+row.daily.VERIFIED,0)).toBe(dataset.records.length);
  expect(months.reduce((n,row)=>n+row.elements.VERIFIED,0)).toBe(88);
  expect(months.reduce((n,row)=>n+row.daily.CONFLICT,0)).toBe(3);
  expect(months.reduce((n,row)=>n+row.observances,0)).toBe(3);
  expect(months.reduce((n,row)=>n+row.civil['RULE-BASED CIVIL'],0)).toBe(1826);
  if (process.env.WRITE_COVERAGE === '1') writeFileSync('docs/v2/COVERAGE.csv', csv.join('\n')+'\n');
});
