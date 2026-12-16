import { describe, expect, it } from 'vitest';
import { serverInfo, instructions } from '../metadata/listing.json';
import { bengaliLabel, toBengali } from '../src/lib/bengali';
import { dailyEvidence } from '../src/lib/coverage';
import { conflictDates } from '../src/lib/kolkata-policy.mjs';
import { eligiblePath, pages } from '../src/lib/routes';
import { verifiedKolkataDays } from '../src/lib/verified-day';
import { verifiedFestivals } from '../src/lib/verified-festivals';
import { convert, daily, festival, publicFestivals, upcoming } from '../src/mcp/readers';
import { dailyOutput, solarOutput } from '../src/mcp/schemas';
import { handleMcp } from '../src/mcp/server';

async function rpc(method: string, params: Record<string, unknown> = {}) {
  const response = await handleMcp(new Request('https://bongoponji.com/mcp', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ method, params, id: 'sample', jsonrpc: '2.0' }),
  }));
  expect(response.status).toBe(200);
  const data = await response.json();
  expect(data.id).toBe('sample');
  expect(data.error).toBeUndefined();
  return data.result;
}
const call = (name: string, args: object) => rpc('tools/call', { name, arguments: args });
const tools = ['get_panjika_for_date', 'convert_to_bengali_date', 'get_festival_date',
  'get_upcoming_observances', 'get_sunrise_sunset'];

describe('Bongoponji MCP publication boundary', () => {
  it('matches every published day, including timestamp offsets and separate element approvals', () => {
    for (const page of verifiedKolkataDays()) {
      const { date } = page;
      const { daily: record, elements, provenance } = dailyEvidence(date, 'kolkata', 'west-bengal');
      const input = { date, city: 'Kolkata' };
      const result = dailyOutput.parse(daily(input, true));
      const solar = solarOutput.parse(daily(input, false));
      expect(solar).toMatchObject({
        status: 'verified', verified: true, date, city: 'Kolkata', timezone: 'Asia/Kolkata',
        sunrise: record!.value.sunrise, sunset: record!.value.sunset, reference_id: provenance!.referenceId,
        source_url: serverInfo.websiteUrl + '/panjika/today/?city=kolkata&region=west-bengal&date=' + date,
      });
      const { summary, ...shared } = solar;
      expect(summary.bn).toContain('সূর্যোদয়');
      expect(result).toMatchObject(shared);
      expect(result.paksha!.bn + ' ' + result.tithi!.name.bn).toBe(page.tithi);
      expect(result.tithi!.ends_at).toBe(record!.value.tithi!.endsAt);
      expect(result.bengali_date).toMatchObject({
        status: 'rule_based_civil', verified: false, convention: 'bangladesh_civil', formatted: { bn: page.bengaliDate },
      });
      for (const key of ['nakshatra', 'yoga', 'karana'] as const) {
        expect(result[key]).toMatchObject(elements
          ? { name: { bn: page[key], latin: expect.stringMatching(/^[A-Za-z ]+$/) }, ends_at: elements.value[key].endsAt }
          : { status: 'not_available', verified: false });
      }
      expect(JSON.stringify(result)).not.toMatch(/latitude|longitude|elevation|observer|evidence/);
    }
  });

  it.each([...conflictDates, '2026-12-04', '2001-06-01'])('withholds all dependent values for %s', date => {
    for (const full of [true, false]) {
      const result = daily({ date, city: 'কলকাতা' }, full);
      expect(result).toMatchObject({ status: 'not_available', verified: false,
        reason: conflictDates.includes(date) ? 'conflict' : date.startsWith('2001') ? 'out_of_coverage' : 'pending' });
      expect(Object.keys(result).sort()).toEqual(['reason', 'source_url', 'status', 'summary', 'verified']);
    }
    expect(upcoming({ from_date: date, days: 1 })).toMatchObject({
      verified: false, coverage: { verified_days: 0 }, festivals: [], sunrise_tithis: [],
    });
  });

  it('rejects unsupported cities without a Kolkata fallback', async () => {
    for (const name of [tools[0], tools[4]]) {
      const result = await call(name, { date: '2027-02-11', city: 'Dhaka' });
      expect(result.structuredContent).toMatchObject({ verified: false, reason: 'unsupported_city' });
      expect(result.structuredContent).not.toHaveProperty('sunrise');
    }
  });

  it('distinguishes the Bangladesh new year from a West Bengal festival approval', async () => {
    const civil = await call(tools[1], { date: '2027-04-14' });
    expect(civil.structuredContent).toMatchObject({
      convention: 'bangladesh_civil', day: 1, month: 1, year: 1434, status: 'rule_based_civil', verified: false,
      formatted: { bn: '১ বৈশাখ ১৪৩৪', en: '1 Baishakh 1434' },
    });
    for (const date of ['2027-04-14', '2027-04-15']) {
      const solar = convert({ date, convention: 'west_bengal' });
      expect(solar).toMatchObject({ convention: 'west_bengal', verified: false, reason: 'solar_pending' });
      expect(solar).not.toHaveProperty('day');
    }
    expect(festival({ name: 'Poila Boishakh', year: 2027 })).toMatchObject({
      matches: [{ date: '2027-04-15', region: 'west-bengal', bengali_label: '১ বৈশাখ ১৪৩৪' }],
    });
  });

  it('uses only the bounded site converter, including leap dates', () => {
    for (const date of ['2019-10-16', '2024-02-29', '2099-12-31']) {
      expect(convert({ date, convention: 'bangladesh_civil' })).toMatchObject({
        formatted: { bn: bengaliLabel(toBengali(date)!) },
      });
    }
    for (const date of ['2019-10-15', '2100-01-01']) {
      expect(convert({ date, convention: 'bangladesh_civil' })).toMatchObject({
        convention: 'bangladesh_civil', reason: 'out_of_coverage', verified: false,
      });
    }
  });

  it('requires both approved event records and eligible detail pages', () => {
    expect(publicFestivals).toHaveLength(verifiedFestivals.length);
    for (const event of verifiedFestivals) {
      const path = '/festivals/' + event.slug + '/' + event.date.slice(0, 4) + '/';
      expect(eligiblePath(path)).toBe(true);
      for (const name of [event.title, event.slug]) {
        expect(festival({ name, year: Number(event.date.slice(0, 4)) })).toMatchObject({
          verified: true, kind: 'festival', source_url: serverInfo.websiteUrl + path,
          matches: [{ date: event.date, calendar: event.calendar, bengali_label: event.bengaliDate }],
        });
      }
    }
    expect(festival({ name: 'Saraswati Puja', year: 2040 })).toMatchObject({ verified: false, reason: 'out_of_coverage' });
  });

  it('publishes only the pending and traditional-belief notice for every held festival', () => {
    const held = pages.filter(page => page.noindex && /^festivals\/[^/]+\/\d{4}$/.test(page.slug));
    expect(held.length).toBeGreaterThan(0);
    for (const page of held) {
      const [, name, year] = page.slug.split('/');
      const result = festival({ name: name.replaceAll('-', ' '), year: Number(year) });
      expect(result).toMatchObject({ verified: false, reason: 'withheld', source_url: 'https://bongoponji.com/disclaimer/' });
      expect(result.summary.bn).toContain('যাচাই অপেক্ষমাণ');
      expect(result.summary.bn).toContain('পূজা, ব্রত বা বিয়ের দিন ঠিক করা একটি প্রথাগত বিশ্বাস।');
      expect(JSON.stringify(result)).not.toMatch(/\d|[০-৯]|matches|ends_at|festivals\//);
    }
    expect(festival({ name: 'দুর্গা পূজা', year: 2027 })).toMatchObject({ reason: 'withheld' });
    expect(festival({ name: 'একাদশী ব্রত', year: 2027 })).toMatchObject({ verified: false, reason: 'unsupported_name' });
  });

  it('lists only the matching sunrise tithis, never a fasting or ritual calendar', () => {
    for (const [bn, latin] of [['একাদশী', 'Ekadashi'], ['পূর্ণিমা', 'Purnima'], ['অমাবস্যা', 'Amavasya']]) {
      for (const year of [2026, 2027]) {
        const expected = verifiedKolkataDays().filter(day => day.date.startsWith(String(year)) && day.tithi.endsWith(bn));
        const result = festival({ name: latin, year });
        expect(result).toEqual(festival({ name: bn, year }));
        expect(result).toMatchObject({ kind: 'sunrise_tithi', verified: expected.length > 0,
          matches: expected.map(day => ({ date: day.date, kind: 'sunrise_tithi', name: { bn, latin } })) });
      }
    }
  });

  it('keeps the range inclusive and partial, with empty and unverified days distinct', () => {
    const range = upcoming({ from_date: '2027-02-11', days: 7 });
    expect(range).toMatchObject({
      coverage: { requested_days: 7, verified_days: 5 },
      festivals: [{ date: '2027-02-11' }], sunrise_tithis: [{ name: { latin: 'Ekadashi' }, date: '2027-02-17' }],
    });
    expect(upcoming({ from_date: '2027-02-11', days: 6 }).sunrise_tithis).toEqual([]);
    expect(upcoming({ from_date: '2027-02-13', days: 1 })).toMatchObject({ reason: 'no_verified_matches' });
    expect(upcoming({ from_date: '2050-02-13', days: 31 })).toMatchObject({ reason: 'out_of_coverage' });
  });
});

describe('MCP discovery and tool contracts', () => {
  it('exposes one bilingual identity, three constrained prompts and two public resources', async () => {
    const init = await rpc('initialize', {
      protocolVersion: '2025-11-25', clientInfo: { name: 'test', version: '1' }, capabilities: {},
    });
    expect(init).toMatchObject({ serverInfo, instructions });
    const { prompts } = await rpc('prompts/list');
    expect(prompts.map((item: { name: string }) => item.name).sort())
      .toEqual(['ajker_panjika', 'bangla_date_today', 'festival_date_bn']);
    for (const { name } of prompts) {
      const prompt = await rpc('prompts/get', { name });
      expect(prompt.messages[0].content.text).toMatch(/get_panjika_for_date|convert_to_bengali_date|get_festival_date/);
    }
    const { resources } = await rpc('resources/list');
    expect(resources).toHaveLength(2);
    for (const { uri, name } of resources) {
      const result = await rpc('resources/read', { uri });
      const records = JSON.parse(result.contents[0].text);
      if (name === 'verified_festivals') expect(records).toEqual(publicFestivals);
      else expect(records).toHaveLength(12);
    }
  });

  it('advertises exactly five annotated, closed-world tools and validates each response', async () => {
    const listing = await rpc('tools/list');
    expect(listing.tools.map((tool: { name: string }) => tool.name)).toEqual(tools);
    const args = [{ date: '2026-11-27' }, { date: '2027-02-11' }, { name: 'সরস্বতী পূজা', year: 2027 },
      { from_date: '2027-02-01', days: 31 }, { date: '2026-11-27', city: 'কলকাতা' }];
    for (const [index, tool] of listing.tools.entries()) {
      expect(tool.annotations).toMatchObject({ readOnlyHint: true, destructiveHint: false, openWorldHint: false });
      expect(tool.title).toMatch(/[অ-হ].* — [A-Za-z]/);
      expect(tool.name.length).toBeLessThanOrEqual(64);
      expect(tool.inputSchema.additionalProperties).toBe(false);
      for (const field of Object.values(tool.inputSchema.properties)) {
        expect(field).toMatchObject({ description: expect.any(String), examples: expect.any(Array) });
      }
      expect(tool.outputSchema.required).toEqual(expect.arrayContaining(['status', 'verified', 'summary', 'source_url']));
      const result = await call(tool.name, args[index]);
      expect(result.isError).toBeFalsy();
      expect(result.structuredContent.source_url).toMatch(/^https:\/\/bongoponji\.com\//);
      expect(JSON.parse(result.content[0].text)).toEqual(result.structuredContent);
    }
  });

  it.each([
    [tools[0], { date: '2027-02-29' }], [tools[0], { date: '2027-01-01', latitude: 0 }],
    [tools[1], { date: '2027-02-01T01:00:00Z' }], [tools[1], { date: '2027-01-01', convention: 'solar' }],
    [tools[2], { name: ' ', year: 2027 }], [tools[2], { name: 'Durga Puja', year: '2027' }],
    [tools[3], { from_date: '2027-02-01', days: 32 }], [tools[3], { from_date: '2027-02-01', days: 0 }],
    [tools[4], { date: '2027-02-11', city: '22.5,88.3' }], [tools[4], { date: '2027-02-01', email: 'x' }],
  ] as const)('rejects invalid arguments to %s', async (name, args) => {
    const result = await call(name, args);
    expect(result.isError).toBe(true);
    expect(result.structuredContent).toBeUndefined();
  });
});
