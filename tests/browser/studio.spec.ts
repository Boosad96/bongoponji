import { expect, test, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function offline(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.context().setOffline(true);
}

async function download(page: Page, selector: string) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator(selector).click()]);
  return readFile(await file.path());
}

test('local search ranks aliases and moves focus both ways offline', async ({ page }) => {
  await offline(page, '/');
  await page.locator('[data-open=finder]').click();
  const input = page.getByRole('searchbox');
  const first = page.locator('#finder li a').first();
  for (const [term, href] of [
    ['ajker tithi','/panjika/today/'], ['bangla tarikh','/'], ['poila boishakh','/festivals/pohela-boishakh/2027/'],
    ['২০২৭ january','/calendar/2027/january/'], ['age calculator','/tools/age-calculator/'],
  ]) {
    await input.fill(term);
    await expect(first).toHaveAttribute('href', href);
    await input.press('ArrowDown');
    await expect(first).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(input).toBeFocused();
  }
});

test('offline approved festival cards include shaped Bengali in landscape and square PNGs', async ({ page }) => {
  await offline(page, '/festivals/shivaratri/2027/?from=private');
  await page.locator('#share-festival').click();
  await expect(page.locator('[data-preview]')).toHaveAttribute('aria-label', /মহাশিবরাত্রি/);
  await expect(page.locator('#share-options input')).toHaveValue('https://bongoponji.com/festivals/shivaratri/2027/');
  for (const [width, height] of [[1200,630], [1080,1080]]) {
    if (width === height) await page.locator('[data-square]').click();
    const bytes = await download(page,'[data-save]');
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([width, height]);
    expect(bytes.length).toBeLessThan(500000);
  }
});

test('offline daily cards respect conflict and regional gates, with a copy fallback', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await offline(page, '/panjika/today/?date=2027-01-31');
  await page.locator('#share-daily').click();
  await expect(page.locator('[data-preview]')).toHaveAttribute('aria-label', /গ্রেগরিয়ান/);
  await expect(page.locator('[data-preview]')).not.toHaveAttribute('aria-label', /তিথি|পক্ষ/);
  await expect(page.locator('[data-save]')).toBeEnabled();
  await page.locator('[data-copy-url]').click();
  await expect(page.locator('#share-options input')).toBeFocused();
  await expect(page.locator('#share-options input')).toHaveValue('https://bongoponji.com/panjika/today/');
});

test('share falls back to text when canvas is unavailable', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {value: () => null}));
  await offline(page, '/panjika/today/?date=2027-01-01&city=dhaka');
  await page.locator('#share-daily').click();
  await expect(page.locator('[data-preview]')).toContainText('নিয়মভিত্তিক');
  await expect(page.locator('[data-save]')).toBeDisabled();
  await expect(page.locator('[data-copy-url]')).toBeEnabled();
});

for (const path of ['/calendar/2027/', '/calendar/bengali-year/1434/baishakh/']) {
  test('offline calendar PDF and approved overlays on ' + path, async ({page}) => {
    await page.setViewportSize({ width:320, height:820 });
    await offline(page,path);
    await page.locator('[data-print]').click();
    await page.locator('[data-ink]').check();
    await page.locator('[data-overlay]').check();
    await expect(page.locator('#studio')).toContainText('আংশিক তালিকা');
    await expect(page.locator('#studio')).toContainText('পয়লা বৈশাখ');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const pdf = await download(page, '[data-output=pdf]');
    expect(pdf.toString('latin1',0,8)).toBe('%PDF-1.4');
    expect(pdf.toString('latin1')).toContain('/MediaBox [0 0 595.28 841.89]');
    expect(pdf.length).toBeLessThan(1500000);
    if (path.includes('baishakh')) {
      const png = await download(page, '[data-output=png]');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1080,1920]);
    }
  });
}

test('Web Share receives an offline image and no private URL', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'canShare', { value: () => true });
    Object.defineProperty(navigator, 'share', { value: async (data: ShareData) => {
      document.body.dataset.shared = JSON.stringify([data.files?.[0].type, data.text, data.url]);
    }});
  });
  await offline(page, '/panjika/today/?date=2027-01-01&from=private');
  await page.locator('#share-daily').click();
  await page.locator('[data-share]').click();
  await expect(page.locator('body')).toHaveAttribute('data-shared', /image\/png.*কৃষ্ণপক্ষ.*null/);
  await expect(page.locator('body')).not.toHaveAttribute('data-shared', /private/);
});

test('pending and invalid requests never get festival or fallback day cards', async ({ page }) => {
  for (const path of ['/festivals/kali-puja/2027/', '/panjika/today/?date=2027-02-29']) {
    await page.goto(path);
    await expect(page.locator('[data-card]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:image"]')).not.toHaveAttribute('content', /\/cards\//);
  }
});

test('clipboard and text-only Web Share use the public path without private selections', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: async (url: string) => { document.body.dataset.copied = url; },
    }});
    Object.defineProperty(navigator, 'canShare', { value: () => false });
    Object.defineProperty(navigator, 'share', { value: async (data: ShareData) => {
      document.body.dataset.shared = data.url;
    }});
  });
  await offline(page, '/panjika/today/?city=dhaka&date=2027-01-01#private');
  await page.locator('#share-daily').click();
  const expected = 'https://bongoponji.com/panjika/today/';
  await page.locator('[data-copy-url]').click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', expected);
  await page.locator('[data-share]').click();
  await expect(page.locator('body')).toHaveAttribute('data-shared', expected);
});
