import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { mcpPaths } from '../src/mcp/routes.mjs';
import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const client = new URL('../dist/client/', import.meta.url);
const server = new URL('../dist/server/', import.meta.url);
const worker = new URL('_worker.js/', client);
await mkdir(worker, { recursive: true });
for (const filename of await readdir(server)) {
  if (filename === 'chunks' || filename.endsWith('.mjs')) {
    await cp(new URL(filename, server), new URL(filename, worker), {
      recursive: true, filter: source => !source.endsWith('.map'),
    });
  }
}
// The Pages package excludes source maps. Remove their references from copied modules.
for (const filename of await readdir(worker, { recursive: true })) {
  if (!filename.endsWith('.mjs')) continue;
  const file = new URL(filename, worker);
  const source = await readFile(file, 'utf8');
  await writeFile(file, source.replace(/\n\/\/# sourceMappingURL=[^\r\n]+\s*$/, '\n'));
}
// Keep the SDK in a lazy server-only module. Do not change Astro's site routing.
await build({
  entryPoints: [fileURLToPath(new URL('../src/mcp/server.ts', import.meta.url))],
  outfile: fileURLToPath(new URL('mcp.mjs', worker)), bundle: true, minify: true,
  format: 'esm', platform: 'browser', target: 'es2022', conditions: ['workerd', 'worker'],
});
await cp(new URL('../src/mcp/routes.mjs', import.meta.url), new URL('routes.mjs', worker));
await writeFile(new URL('index.js', worker), `import site from './entry.mjs';
import { withMcp } from './routes.mjs';
export default withMcp(site, () => import('./mcp.mjs'));
`);
await writeFile(new URL('_routes.json', client), JSON.stringify({
  version: 1,
  include: ['/', '/today', '/today/', '/panjika/*', '/panchang/*', '/widgets', '/widgets/*', ...mcpPaths],
  // The subscription is a static file inside the dynamic /panjika/* namespace.
  exclude: ['/panjika/kolkata.ics'],
}, null, 2) + '\n');
