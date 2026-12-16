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
  const evidence = [];
  for (const [name, example] of Object.entries(listing.cases)) {
    const result = await client.callTool({ name, arguments: example.arguments });
    assert.partialDeepStrictEqual(result.structuredContent, example.expected);
    assert.equal(new URL(result.structuredContent.source_url).origin, listing.serverInfo.websiteUrl);
    assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent);
    evidence.push({ prompt: example.query, name, arguments: example.arguments, output: result.structuredContent });
  }

  // MCP has no natural-language router. Check capability absence and actual refusals.
  for (const [i, names] of [['get_wedding_muhurat'], ['get_kundli', 'get_horoscope']].entries()) {
    const calls = [];
    for (const name of names) {
      assert.ok(!tools.some(tool => tool.name === name));
      const result = await client.callTool({ name, arguments: {} });
      assert.equal(result.isError, true);
      assert.equal(result.structuredContent, undefined);
      assert.match(result.content[0].text, /Tool .* not found/);
      calls.push({ name, arguments: {}, output: result });
    }
    evidence.push({ prompt: listing.negatives[i].prompt, calls });
  }
  const name = 'get_panjika_for_date';
  const args = { date: '2150-01-01', city: 'Kolkata' };
  const refusal = await client.callTool({ name, arguments: args });
  assert.partialDeepStrictEqual(refusal.structuredContent, {
    status: 'not_available', verified: false, reason: 'out_of_coverage',
  });
  assert.deepEqual(Object.keys(refusal.structuredContent).sort(), ['reason', 'source_url', 'status', 'summary', 'verified']);
  assert.deepEqual(JSON.parse(refusal.content[0].text), refusal.structuredContent);
  evidence.push({ prompt: listing.negatives[2].prompt, name, arguments: args, output: refusal.structuredContent });

  for (const path of ['openai-apps-challenge', 'google-connected-apps']) {
    const response = await fetch(new URL('/.well-known/' + path, endpoint), { redirect: 'error' });
    assert.equal(response.status, 404, 'Run this local test with both verification bindings unset');
  }
  if (process.argv.includes('--json')) console.log(JSON.stringify(evidence, null, 2));
  else console.log('Passed local Pages negotiation, 5 boundary checks, 5 positive and 3 negative cases, 3 prompts, 2 resources and 2 unset bindings.');
} finally {
  await client.close();
}
