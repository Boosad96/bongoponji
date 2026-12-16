// Local Pages only. Run after npm run build and npm run preview:pages -- --port 8832.
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import listing from '../metadata/listing.json' with { type: 'json' };

const endpoint = new URL('http://127.0.0.1:8832/mcp');
const client = new Client({ name: 'bongoponji-local-check', version: '1' });
try {
  await client.connect(new StreamableHTTPClientTransport(endpoint, { requestInit: { redirect: 'error' } }));
  assert.deepEqual(client.getServerVersion(), listing.serverInfo);
  assert.equal(client.getInstructions(), listing.instructions);
  const { tools } = await client.listTools();
  const { prompts } = await client.listPrompts();
  const { resources } = await client.listResources();
  assert.deepEqual([tools.length, prompts.length, resources.length], [5, 3, 2]);
  for (const { name } of prompts) assert.ok((await client.getPrompt({ name })).messages.length);
  for (const { uri } of resources) assert.ok((await client.readResource({ uri })).contents.length);
  for (const [name, args, status] of [
    ['get_panjika_for_date', { date: '2026-11-27' }, 'verified'],
    ['get_sunrise_sunset', { date: '2026-12-09' }, 'not_available'],
    ['convert_to_bengali_date', { date: '2027-04-14' }, 'rule_based_civil'],
    ['get_festival_date', { name: 'দুর্গাপূজা', year: 2027 }, 'not_available'],
    ['get_upcoming_observances', { from_date: '2027-02-01', days: 28 }, 'verified'],
  ]) {
    const result = await client.callTool({ name, arguments: args });
    assert.equal(result.structuredContent?.status, status, name);
    assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent);
  }
  for (const [name, example] of Object.entries(listing.cases)) {
    const result = await client.callTool({ name, arguments: example.arguments });
    assert.partialDeepStrictEqual(result.structuredContent, example.expected);
    assert.equal(new URL(result.structuredContent.source_url).origin, listing.serverInfo.websiteUrl);
  }
  console.log('Passed local Pages MCP negotiation, 5 boundary checks, 5 listing examples, 3 prompts and 2 resources.');
} finally {
  await client.close();
}
