import { z } from 'zod';

const date = z.iso.date().refine(value => !value.startsWith('0000-'));
const requestedDate = date.meta({ description: 'Local Gregorian date, YYYY-MM-DD.', examples: ['2027-02-11'] });
const city = z.string().trim().max(50).regex(/^[A-Za-z\u0980-\u09FF]+(?:[ -][A-Za-z\u0980-\u09FF]+)*$/).default('Kolkata')
  .meta({ description: 'City name only. Only Kolkata (কলকাতা) is supported.', examples: ['Kolkata'] });
export const dailyInput = z.strictObject({ date: requestedDate, city });
const convention = z.enum(['bangladesh_civil', 'west_bengal']);
export const conversionInput = z.strictObject({
  date: requestedDate,
  convention: convention.default('bangladesh_civil').meta({
    description: 'Bangladesh civil by default. West Bengal solar conversion is pending.',
    examples: ['bangladesh_civil', 'west_bengal'],
  }),
});
export const festivalInput = z.strictObject({
  name: z.string().trim().max(80).regex(/^[A-Za-z\u0980-\u09FF]+(?:[ -][A-Za-z\u0980-\u09FF]+)*$/).meta({
    description: 'Festival or sunrise tithi name, in Bengali or Latin script.', examples: ['সরস্বতী পূজা', 'Ekadashi'],
  }),
  year: z.int().min(1000).max(9999).meta({ description: 'Four-digit Gregorian year.', examples: [2027] }),
});
export const rangeInput = z.strictObject({
  from_date: date.meta({ description: 'First Kolkata date, inclusive (YYYY-MM-DD).', examples: ['2027-02-01'] }),
  days: z.int().min(1).max(31).meta({ description: 'Number of consecutive days, 1 to 31.', examples: [14] }),
});

const label = z.strictObject({ bn: z.string(), latin: z.string() });
const bilingual = z.strictObject({ bn: z.string(), en: z.string() });
const source_url = z.url({ protocol: /^https$/, hostname: /^bongoponji\.com$/ });
const common = {
  verified: z.boolean().describe('True only for published facts, never a guarantee of continuous coverage.'),
  summary: bilingual, source_url, reason: z.string().optional(),
};
const result = { ...common, status: z.enum(['verified', 'not_available']) };
const unavailable = z.strictObject({ ...common, verified: z.literal(false), status: z.literal('not_available'), reason: z.string() });
const civilFields = z.strictObject({
  date, method: z.string(), year: z.int(), month: z.int(), day: z.int(), month_name: label, formatted: bilingual,
});
export const conversionOutput = z.strictObject({
  ...common, ...civilFields.partial().shape, convention, verified: z.literal(false),
  status: z.enum(['rule_based_civil', 'not_available']),
});
const localClock = z.string().regex(/^\d{2}:\d{2}$/);
const solarFields = z.strictObject({
  date, city: z.literal('Kolkata'), sunrise: localClock, sunset: localClock,
  timezone: z.literal('Asia/Kolkata'), reference_id: z.string(),
});
const event = z.strictObject({ name: label, ends_at: z.iso.datetime({ offset: true }) });
const element = z.union([event, unavailable]);
const dailyFields = solarFields.extend({
  paksha: label, tithi: event, nakshatra: element, yoga: element, karana: element, bengali_date: conversionOutput,
});
// MCP requires object roots. Success fields are absent on refusals.
export const solarOutput = z.strictObject({ ...result, ...solarFields.partial().shape });
export const dailyOutput = z.strictObject({ ...result, ...dailyFields.partial().shape });
const coverage = z.strictObject({ verified_days: z.int(), requested_days: z.int() })
  .describe('Kolkata sunrise records in the interval. Festival approvals are separate.');
const festival = z.strictObject({
  kind: z.literal('festival'), date, name: label, region: z.literal('west-bengal'),
  bengali_label: z.string(), calendar: z.string(), source_url,
});
const observation = z.strictObject({
  kind: z.literal('sunrise_tithi'), date, name: label, city: z.literal('Kolkata'), source_url,
});
export const festivalOutput = z.strictObject({
  ...result, kind: z.enum(['festival', 'sunrise_tithi']).optional(),
  coverage: coverage.optional(), matches: z.array(z.union([festival, observation])).optional(),
});
export const rangeOutput = z.strictObject({
  ...result, from_date: date, days: z.int(), coverage,
  festivals: z.array(festival), sunrise_tithis: z.array(observation),
});
