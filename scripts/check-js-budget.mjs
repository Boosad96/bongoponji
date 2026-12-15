// Conservative local bound: count every generated chunk, even unused ones,
// plus the service worker and all inline scripts (including structured data).
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const base = 'http://127.0.0.1:' + Number(process.argv[2] || 8798);
const dir = 'dist/client';
const chunks = (await readdir(dir, { recursive: true })).filter(name => name.endsWith('.js') && !name.startsWith('_worker.js'));
assert(chunks.includes('sw.js') && chunks.some(name => name.startsWith('_astro/')));
let shared = 0;
for (const name of chunks) shared += gzipSync(await readFile(dir + '/' + name)).length;
const rows = (await readFile('docs/v2/LIGHTHOUSE_REPEAT.csv', 'utf8')).trim().split('\n').slice(1);
for (const path of new Set(rows.map(line => line.split(',')[1]))) {
  const response = await fetch(base + path, { redirect: 'error' });
  assert.equal(response.status, 200);
  const scripts = [...(await response.text()).matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(scripts.length > 0);
  const bytes = scripts.reduce((sum, [, body]) => sum + (body ? gzipSync(body).length : 0), shared);
  console.log(path, bytes);
  assert(bytes <= 100 * 1024, path + ' exceeds 100 KiB gzip budget');
}
