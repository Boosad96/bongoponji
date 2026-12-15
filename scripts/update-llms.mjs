// Render the committed public files using the same TypeScript readers as Astro.
import { writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { llmsShort, llmsFull } = await vite.ssrLoadModule('/src/lib/llms.ts');
  await writeFile('public/llms.txt', llmsShort());
  await writeFile('public/llms-full.txt', llmsFull());
} finally {
  await vite.close();
}
