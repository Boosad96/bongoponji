// Run against a local apex Pages copy. Supply AXE_PATH pointing to axe-core 4.14.1 axe.min.js.
import { chromium } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const output = 'docs/v2/phase-g';
await mkdir(output, { recursive: true });
const samples = new Map((await readFile('docs/v2/LIGHTHOUSE_REPEAT.csv', 'utf8'))
  .trim().split('\n').slice(1).map(row => row.split(',').slice(0, 2)));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [390, 1440, 320]) for (const colorScheme of ['light', 'dark']) {
    const page = await browser.newPage({
      baseURL: 'http://127.0.0.1:' + Number(process.argv[2] || 8796), viewport: { width, height: 844 },
      hasTouch: width < 768, colorScheme, reducedMotion: 'reduce', serviceWorkers: 'block',
    });
    await page.route('https://**/*', route => route.abort());
    for (const [sample, path] of samples) {
      const response = await page.goto(path);
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      const id = [sample, colorScheme, width].join('-');
      if (width !== 320) await page.screenshot({ path: output + '/' + id + '.jpg', quality: 86 });
      await page.addScriptTag({ path: process.env.AXE_PATH });
      const result = await page.evaluate(async () => {
        const { violations, incomplete } = await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] },
        });
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          violations: violations.map(v => [v.id, v.impact, v.nodes.length, v.nodes[0].target]),
          review: incomplete.map(v => v.id),
        };
      });
      console.log(JSON.stringify({ id, ...result }));
      if (result.overflow || result.violations.length) process.exitCode = 1;
    }
    await page.close();
  }
} finally {
  await browser.close();
}
