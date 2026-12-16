import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { instructions, serverInfo, tools } from '../../metadata/listing.json';
import { calendarEvidence } from '../lib/bengali';
import { monthNames } from './names';
import { convert, daily, festival, publicFestivals, upcoming } from './readers';
import * as schemas from './schemas';

function copy(key: keyof typeof tools) {
  const { title, description } = tools[key];
  const { from, to } = calendarEvidence.bangladesh;
  return { title, description: description.replace('{from}', from).replace('{to}', to) };
}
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
    ...copy('get_panjika_for_date'),
    annotations, inputSchema: schemas.dailyInput, outputSchema: schemas.dailyOutput,
  }, input => answer(daily(input, true)));
  server.registerTool('convert_to_bengali_date', {
    ...copy('convert_to_bengali_date'),
    annotations, inputSchema: schemas.conversionInput, outputSchema: schemas.conversionOutput,
  }, input => answer(convert(input)));
  server.registerTool('get_festival_date', {
    ...copy('get_festival_date'),
    annotations, inputSchema: schemas.festivalInput, outputSchema: schemas.festivalOutput,
  }, input => answer(festival(input)));
  server.registerTool('get_upcoming_observances', {
    ...copy('get_upcoming_observances'),
    annotations, inputSchema: schemas.rangeInput, outputSchema: schemas.rangeOutput,
  }, input => answer(upcoming(input)));
  server.registerTool('get_sunrise_sunset', {
    ...copy('get_sunrise_sunset'),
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
