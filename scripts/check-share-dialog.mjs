// Local Pages preview and apex packages only. See docs/v2/FINAL_RELEASE_REPORT.md.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const output = 'docs/v2/phase-h';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const [build, port] of [['preview', 8821], ['apex', 8822]]) {
    for (const colorScheme of ['light', 'dark']) {
      for (const width of [320, 390, 1440]) {
        const page = await browser.newPage({
          baseURL: 'http://127.0.0.1:' + port, viewport: { width, height: 844 },
          colorScheme, reducedMotion: 'reduce', serviceWorkers: 'block',
        });
        await page.route('https://**/*', route => route.abort());
        const path = build === 'preview' ? '/festivals/shivaratri/2027/' : '/panjika/today/';
        await page.goto(path + '?date=2027-01-01&city=kolkata#selection');
        await page.locator('[data-card]').click();
        const dialog = page.locator('#share-options');
        await dialog.locator('canvas').waitFor();
        assert.equal(await dialog.locator('input').inputValue(), 'https://bongoponji.com' + path);
        assert(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
        const id = [build, colorScheme, width].join('-');
        if (width !== 320) await page.screenshot({ path: output + '/' + id + '.jpg', quality: 88 });
        await page.addScriptTag({ path: process.env.AXE_PATH });
        const result = await page.evaluate(async () => {
          const { violations, incomplete } = await window.axe.run(document.querySelector('#share-options'), {
            runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] },
          });
          return { violations: violations.map(v => v.id), review: incomplete.map(v => v.id) };
        });
        console.log(JSON.stringify({ id, ...result }));
        if (result.violations.length) process.exitCode = 1;
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
