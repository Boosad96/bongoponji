import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { instructions, serverInfo } from '../../metadata/listing.json';
import { calendarEvidence } from '../lib/bengali';
import { monthNames } from './names';
import { convert, daily, festival, publicFestivals, upcoming } from './readers';
import * as schemas from './schemas';

const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
function answer(structuredContent: Record<string, unknown>) {
  return { structuredContent, content: [{ type: 'text' as const, text: JSON.stringify(structuredContent) }] };
}

const prompts = [
  ['ajker_panjika', 'আজকের পঞ্জিকা', 'Use get_panjika_for_date with today’s local Kolkata date and city Kolkata.'],
  ['festival_date_bn', 'উৎসবের তারিখ', 'Ask for the festival name and Gregorian year. Use get_festival_date. Never infer rituals or fasting.'],
  ['bangla_date_today', 'আজকের বাংলা তারিখ', 'Use convert_to_bengali_date with today’s Dhaka date and bangladesh_civil. Label the convention.'],
];
const resources = [
  { name: 'verified_festivals', title: 'যাচাইকৃত উৎসব — Verified West Bengal festivals', data: publicFestivals },
  { name: 'bengali_months', title: 'বাংলা মাস — Bengali months in calendar order', data: monthNames },
];

function createServer() {
  const server = new McpServer(serverInfo, { instructions });
  // Closed-world readers only: approved day, bounded civil rule, eligible events,
  // filtered discovery index and the two public solar fields respectively.
  server.registerTool('get_panjika_for_date', {
    title: 'দিনের বাংলা পঞ্জিকা — Bengali panjika for a date',
    description: 'আজ তিথি কী? Use for “ajke tithi ki” or “What is today’s tithi?” Give a local Gregorian date and optional city (Kolkata only, default). Returns verified sunrise tithi, paksha, nakshatra, yoga, karana, end times, sunrise and sunset, with a separate Bangladesh civil date. Coverage has gaps. No ritual timings.',
    annotations, inputSchema: schemas.dailyInput, outputSchema: schemas.dailyOutput,
  }, input => answer(daily(input, true)));
  const { from, to } = calendarEvidence.bangladesh;
  server.registerTool('convert_to_bengali_date', {
    title: 'বাংলা তারিখ রূপান্তর — Convert to a Bengali date',
    description: `আজকের বাংলা তারিখ কত? Use for “ajker bangla tarikh” or “What is the Bengali date today?” Give a Gregorian date and optional convention. Returns Bangabda day, month and year under Bangladesh’s rule-based civil calendar by default (${from} through ${to}). West Bengal solar conversion is unavailable.`,
    annotations, inputSchema: schemas.conversionInput, outputSchema: schemas.conversionOutput,
  }, input => answer(convert(input)));
  server.registerTool('get_festival_date', {
    title: 'উৎসবের তারিখ — Bengali festival dates',
    description: 'সরস্বতী পূজা কবে? Use for “ekadashi kobe” or “When is Durga Puja?” Give a name and Gregorian year. Returns approved West Bengal festival dates or Kolkata sunrise matches for Ekadashi, Purnima or Amavasya. Withheld festivals return no date. No fasting dates or worship times.',
    annotations, inputSchema: schemas.festivalInput, outputSchema: schemas.festivalOutput,
  }, input => answer(festival(input)));
  server.registerTool('get_upcoming_observances', {
    title: 'আসন্ন উৎসব ও তিথি — Upcoming festivals and sunrise tithis',
    description: 'আগামী সপ্তাহে কোন উৎসব আছে? Use for “samne purnima kobe” or “Which festivals are coming up?” Give a start date and 1–31 days. Returns published West Bengal festivals and Kolkata sunrise Ekadashi, Purnima and Amavasya separately, with coverage gaps. No ritual schedule.',
    annotations, inputSchema: schemas.rangeInput, outputSchema: schemas.rangeOutput,
  }, input => answer(upcoming(input)));
  server.registerTool('get_sunrise_sunset', {
    title: 'সূর্যোদয় ও সূর্যাস্ত — Kolkata sunrise and sunset',
    description: 'আজ সূর্যোদয় কখন? Use for “surjoday surjasto” or “When is sunset in Kolkata?” Give a Gregorian date and optional city (Kolkata only, default). Returns local sunrise and sunset times on verified days only. Other cities and gaps are unavailable.',
    annotations, inputSchema: schemas.dailyInput, outputSchema: schemas.solarOutput,
  }, input => answer(daily(input, false)));

  for (const [id, title, instruction] of prompts) {
    server.registerPrompt(id, { title, description: instruction }, () => ({
      messages: [{ role: 'user', content: { type: 'text',
        text: `${title}। ${instruction} Ask if the date is uncertain. Answer in Bengali with source_url. Respect unavailable results. Never guess.` } }],
    }));
  }
  for (const { name, title, data } of resources) {
    const uri = 'bongoponji://reference/' + name;
    const mimeType = 'application/json';
    server.registerResource(name, uri, { title, mimeType }, () => ({
      contents: [{ uri, mimeType, text: JSON.stringify(data) }],
    }));
  }
  return server;
}

export async function handleMcp(request: Request) {
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, enableJsonResponse: true, maxRequestBodySize: 64 * 1024,
  });
  const server = createServer();
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
