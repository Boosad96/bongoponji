// Offline generation. The server supplies the wire schemas and checks the examples.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createServer } from 'vite';
import m from '../metadata/listing.json' with { type: 'json' };
import { reviewerDocs } from './mcp-docs.mjs';

const check = process.argv.includes('--check');
const json = value => JSON.stringify(value, null, 2) + '\n';
async function emit(path, data) {
  if (check) {
    assert.ok((await readFile(path)).equals(Buffer.from(data)), 'Regenerate ' + path);
  } else {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, data);
  }
}

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true } });
try {
  const { url, serverInfo, keywords, examples } = await vite.ssrLoadModule('/src/lib/mcp-listing.ts');
  const { llmsFull, llmsShort } = await vite.ssrLoadModule('/src/lib/llms.ts');
  const { handleMcp } = await vite.ssrLoadModule('/src/mcp/server.ts');
  const { name, title, version, websiteUrl, icons } = serverInfo;
  const endpoint = url('endpoint');
  const remote = { type: 'streamable-http', url: endpoint };
  const registryName = m.namespace + '/' + name;
  const icon = icons[0].src;
  const links = { website: websiteUrl, support: url('support'), privacy: url('privacy'), terms: url('terms') };
  assert.ok(title.length <= 100 && m.short.length <= 30 && m.registryDescription.length <= 100);
  assert.ok(m.long.length <= 2000 && m.oneLiner.length <= 200 && m.categories.length >= 1 && m.categories.length <= 5);
  assert.ok(m.starters.length === 3 && m.starters.every(q => q.length <= 128));
  assert.equal(m.capabilities.length, 3);
  assert.equal(m.examples.length, 3);
  assert.equal(m.negatives.length, 3);
  assert.equal(new URL(icon).origin, websiteUrl);
  const png = await readFile('public' + new URL(icon).pathname);
  assert.ok(png.readUInt32BE(16) >= 512 && png.readUInt32BE(16) === png.readUInt32BE(20));
  const plugin = {
    name: title, version, short_description: m.short, description: m.long, category: m.categories[0],
    capabilities: ['read'], keywords, countries: m.countries, availability: m.availability, languages: m.languages,
    starter_prompts: m.starters, icon_url: icon, website_url: websiteUrl, support_url: links.support,
    privacy_policy_url: links.privacy, terms_of_service_url: links.terms,
  };
  const files = { 'plugin.json': json(plugin), 'mcp.json': json({ mcpServers: {
    [name]: { ...remote, auth: { type: 'none' } },
  } }) };
  // Build from the two allowlisted in-memory documents only. No filesystem walk or environment interpolation.
  assert.doesNotMatch(JSON.stringify(files), /Bearer |BEGIN .*PRIVATE KEY|sk-[A-Za-z0-9_-]{16,}|password|client_secret|api[_-]?key|access_token|localhost|\.pages\.dev/i);
  for (const [file, data] of Object.entries(files)) await emit('plugin/' + file, data);
  const zip = execFileSync('python3', ['-c', `
import io, json, sys, zipfile
files = json.load(sys.stdin)
buf = io.BytesIO()
with zipfile.ZipFile(buf, 'w') as z:
    for path, text in files.items():
        info = zipfile.ZipInfo(path, (1980, 1, 1, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        z.writestr(info, text.encode('utf-8'))
with zipfile.ZipFile(buf) as z:
    assert z.namelist() == ['plugin.json', 'mcp.json'] and z.testzip() is None
    assert all(z.read(k).decode() == v for k,v in files.items())
sys.stdout.buffer.write(buf.getvalue())`], { input: json(files) });
  await emit('plugin/bongoponji.zip', zip);

  await emit('server.json', json({
    $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
    name: registryName, title, description: m.registryDescription, version, websiteUrl, icons,
    repository: { url: m.repository, source: 'github' }, remotes: [remote],
    _meta: { 'io.modelcontextprotocol.registry/publisher-provided': {
      description: m.long, keywords, documentation: url('documentation'), languages: m.languages,
    } },
  }));
  for (const [path, text] of Object.entries(reviewerDocs(m, { registryName, icon, endpoint, links, url, examples }))) {
    await emit(path, text.trim() + '\n');
  }
  await emit('public/llms.txt', llmsShort());
  const full = llmsFull();
  for (const key of keywords) assert.ok(full.toLowerCase().includes(key.toLowerCase()), 'Missing discovery phrase ' + key);
  await emit('public/llms-full.txt', full);

  async function rpc(method, params = {}) {
    const body = { jsonrpc: '2.0', id: 1, method, params };
    const response = await handleMcp(new Request(endpoint, {
      method: 'POST', body: json(body), headers: { Accept: 'application/json, text/event-stream', 'Content-Type': 'application/json' },
    }));
    assert.equal(response.status, 200);
    const { result } = await response.json();
    assert.ok(result && !result.isError, method + ' failed');
    return { body, result };
  }
  const { tools } = (await rpc('tools/list')).result;
  assert.deepEqual(tools.map(t => t.name), examples.map(t => t.name));
  const { prompts } = (await rpc('prompts/list')).result;
  const { resources } = (await rpc('resources/list')).result;
  const common = { ...serverInfo, description: m.oneLiner, documentationUrl: url('documentation'), keywords };
  await emit('public' + m.urls.catalog, json({
    ...common, servers: [{ name, ...remote, serverCard: url('card') }], openapi: url('openapi'),
  }));
  await emit('public' + m.urls.card, json({
    ...common, instructions: m.instructions, transport: remote, authentication: { type: 'none' },
    capabilities: { tools: {}, prompts: {}, resources: {} }, tools, prompts, resources,
  }));

  // All five calls use ONE wire operation. Use named branches instead of inventing REST paths.
  const schemas = {}, requests = {}, results = {};
  const object = properties => ({ type: 'object', properties, required: Object.keys(properties) });
  const envelope = { jsonrpc: { const: '2.0' }, id: { type: ['integer', 'string'] } };
  for (const tool of tools) {
    const { name, description, title, inputSchema, outputSchema } = tool;
    const sample = m.cases[name];
    const { body, result } = await rpc('tools/call', { name, arguments: sample.arguments });
    assert.partialDeepStrictEqual(result.structuredContent, sample.expected);
    assert.equal(result.structuredContent.verified, sample.expected.verified ?? true);
    assert.equal(new URL(result.structuredContent.source_url).origin, websiteUrl);
    const { $schema: _in, ...input } = inputSchema;
    const { $schema: _out, ...output } = outputSchema;
    schemas[name] = { title, description, 'x-operationId': name,
      ...object({ ...envelope, method: { const: 'tools/call' }, params: object({ name: { const: name }, arguments: input }) }) };
    schemas[name + 'Result'] = object({ ...envelope, result: object({ structuredContent: output }) });
    requests[name] = { summary: sample.query, value: body };
    results[name] = { summary: sample.result, value: { jsonrpc: '2.0', id: 1, result } };
  }
  const branches = suffix => tools.map(t => ({ $ref: '#/components/schemas/' + t.name + suffix }));
  const media = (schema, examples) => ({ 'application/json': { schema, examples } });
  await emit('public' + m.urls.openapi, json({
    openapi: '3.1.0', info: { title, version, description: m.long }, servers: [{ url: websiteUrl }], security: [],
    paths: { [m.urls.endpoint]: { post: {
      operationId: 'callBongoponjiTool', summary: m.oneLiner,
      description: 'After MCP initialization send JSON-RPC tools/call. Accept both application/json and text/event-stream. Use the negotiated MCP-Protocol-Version.',
      requestBody: { required: true, content: media({ oneOf: branches('') }, requests) },
      responses: {
        200: { description: 'Read-only result, refusal or JSON-RPC error.', content: media({ anyOf: [
          ...branches('Result'), object({ ...envelope, result: object({ isError: { const: true } }) }),
          object({ ...envelope, error: { type: 'object' } }),
        ] }, results) },
        default: { description: 'Invalid origin, request, protocol version, size or media type.' },
      },
    } } }, components: { schemas },
  }));
  console.log((check ? 'Verified' : 'Generated') + ' three listings, ZIP, Registry, discovery and five local tool examples.');
} finally {
  await vite.close();
}
