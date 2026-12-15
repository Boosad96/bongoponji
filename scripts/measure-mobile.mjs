// Lighthouse runs separately from project dependencies. See docs/v2/PHASE_G.md.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const { default: lighthouse } = await import(process.env.LIGHTHOUSE_PATH || 'lighthouse');
const origin = 'http://127.0.0.1:' + Number(process.argv[2] || 8798);
const port = 9333;
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const [header, ...samples] = readFileSync('docs/v2/LIGHTHOUSE_REPEAT.csv', 'utf8').trim().split('\n');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--remote-debugging-port=' + port, '--headless', '--disable-dev-shm-usage', '--disable-background-networking'],
});
try {
  console.log(header);
  for (const line of samples) {
    const [name, path, run] = line.split(',');
    const url = origin + path;
    const { lhr } = await lighthouse(url, {
      port, onlyCategories: categories,
      blockedUrlPatterns: ['*googletagmanager.com*', '*google-analytics.com*'],
    });
    assert(!lhr.runtimeError, lhr.runtimeError?.message);
    assert.equal(lhr.finalDisplayedUrl, url);
    const requests = lhr.audits['network-requests'].details.items.filter(q => q.url.startsWith(origin + '/'));
    const document = requests.find(q => q.resourceType === 'Document' && q.url === url);
    assert.equal(document?.statusCode, 200);
    const bytes = type => requests.filter(q => !type || q.resourceType === type).reduce((s,q) => s + q.transferSize, 0);
    const scores = categories.map(k => {
      assert(Number.isFinite(lhr.categories[k].score));
      return Math.round(lhr.categories[k].score * 100);
    });
    const values = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time']
      .map(k => lhr.audits[k].numericValue);
    assert(values.every(Number.isFinite));
    const [lcp, cls, tbt] = values;
    console.log([name, path, run, lhr.fetchTime, ...scores, Math.round(lcp), cls.toFixed(5), Math.round(tbt),
      bytes(), bytes('Document'), bytes('Script'), bytes('Stylesheet'), bytes('Font'), document.resourceSize].join(','));
    console.error(name, run, lhr.runWarnings, Object.keys(lhr.audits).filter(k => lhr.audits[k].score === 0));
  }
} finally {
  await browser.close();
}
