// Run against a local production-origin Pages package. No external requests.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const port = Number(process.argv[2] || 8798);
const baseURL = 'http://127.0.0.1:' + port;
const context = await chromium.launchPersistentContext('', {
  executablePath: process.env.CHROMIUM_PATH, baseURL, viewport: {width: 320, height: 780},
});
try {
  await context.route('https://**/*', route => route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  // Start with an older registration URL. The normal page must replace that controller
  // and drop earlier app caches, preserving other applications on the same origin.
  await page.goto('/widgets/embed/');
  assert.equal(await page.locator('link[rel=manifest]').count(), 0);
  assert.equal(await page.evaluate(() => navigator.serviceWorker.controller), null);
  await page.evaluate(() => navigator.serviceWorker.register('/sw.js?prior').then(() => true));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('?prior'));
  await page.evaluate(async () => {
    await caches.open('bongoponji-offline-obsolete');
    await caches.open('unrelated');
  });
  await page.goto('/');
  await page.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js') && navigator.serviceWorker.controller.state === 'activated');
  const cdp = await context.newCDPSession(page);
  await cdp.send('Page.enable');
  const manifest = await cdp.send('Page.getAppManifest');
  assert.deepEqual(manifest.errors, []);
  assert.equal(JSON.parse(manifest.data).display, 'standalone');
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
  assert.deepEqual(installabilityErrors, []);
  const files = await page.evaluate(async () => {
    const keys = await caches.keys();
    const cache = await caches.open(keys.find(name => name.startsWith('bongoponji-offline-')));
    return { keys, urls: (await cache.keys()).map(request => new URL(request.url).pathname) };
  });
  assert.equal(files.keys.length, 2);
  assert.ok(files.keys.includes('unrelated') && !files.keys.includes('bongoponji-offline-obsolete'));
  assert.deepEqual(files.urls.sort(), ['/downloads/bangladesh-calendar-2027.pdf', '/icon-192.png']);

  await page.goto('/panjika/tomorrow/?city=dhaka');
  await page.locator('.daily-hero').waitFor();
  await context.setOffline(true);
  for (const path of ['/', '/panjika/today/', '/panjika/tomorrow/?city=dhaka', '/tools/bengali-birthday/']) {
    const response = await page.goto(path);
    assert.equal(response.fromServiceWorker(), true);
    assert.equal(response.headers()['cache-control'], 'no-store');
    assert.match(await page.locator('h1').innerText(), /অফলাইন/);
    assert.match(await page.locator('small').innerText(), /শেষ হালনাগাদ/);
    assert.equal(await page.locator('time, .daily-hero, form, script').count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.locator('a[download]').click()]);
  assert.equal((await readFile(await pdf.path())).subarray(0, 5).toString(), '%PDF-');
  await context.setOffline(false);
  await page.locator('.retry').click();
  await page.locator('#personal-date').waitFor();
  const after = await page.evaluate(async () => {
    const keys = await caches.keys();
    const cache = await caches.open(keys.find(name => name.startsWith('bongoponji-offline-')));
    return (await cache.keys()).map(request => new URL(request.url).pathname).sort();
  });
  assert.deepEqual(after, files.urls);
  assert.deepEqual(errors, []);
  console.log('Chromium manifest, installability, worker upgrade, cache cleanup, offline routes, civil PDF and recovery passed.');
} finally {
  await context.close();
}
