import { expect, test } from '@playwright/test';

test('widget snippets copy accessible themed frames and reject unknown settings', async ({page, context}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/widgets/');
  await page.locator('#widget-theme').selectOption('dark');
  const month = page.locator('[data-widget]').nth(1);
  await month.locator('button').click();
  await expect(month.locator('[role=status]')).toHaveText('কপি হয়েছে।');
  const code = await page.evaluate(() => navigator.clipboard.readText());
  expect(code).toEqual(await month.locator('textarea').inputValue());
  expect(code).toContain('src="https://bongoponji.com/widgets/embed/?mode=month&amp;theme=dark"');
  expect(code).toContain('referrerpolicy="no-referrer"');
  expect(code).toContain('width:100%');
  await month.locator('a').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('table button').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.locator('table button').first().click();
  await expect(page.locator('dialog[open] a.button')).toHaveAttribute('target','_blank');
  const response = await page.goto('/widgets/embed/?mode=festival&festival=unknown&theme=unknown');
  expect(response?.headers()['content-security-policy']).toContain('frame-ancestors');
  expect(response?.headers()['referrer-policy']).toBe('no-referrer');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await expect(page.locator('time, script[src*=googletagmanager]')).toHaveCount(0);
});

test('saved calendar and dated bookmarks stay local and reset preserves unrelated keys', async ({page}) => {
  await page.goto('/panjika/today/?city=dhaka&region=bangladesh&date=2027-01-31');
  await page.locator('#preferences > summary').click();
  await page.locator('#save-calendar').click();
  await page.locator('#bookmark').click();
  await page.locator('#bookmark').click();
  await page.locator('#theme').click();
  await page.evaluate(() => {
    localStorage.setItem('other', 'untouched');
    localStorage.setItem('bongoponji-personal-wedding','2027-04-13');
    localStorage.setItem('bongoponji-personal-method','civil');
  });
  await page.goto('/');
  await expect(page.locator('.daily-hero .eyebrow').first()).toContainText('কলকাতা');
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  const saved = page.getByRole('link',{name:'আমার পঞ্জিকা · ঢাকা · বাংলাদেশ · আজ'});
  await expect(saved).toHaveAttribute('href','/panjika/today/?city=dhaka&region=bangladesh');
  await page.locator('#preferences > summary').click();
  const link = page.locator('#preferences li a');
  await expect(link).toHaveCount(1);
  await link.click();
  await expect(page.locator('.daily-hero time').first()).toHaveAttribute('datetime','2027-01-31');
  await page.locator('#preferences > summary').click();
  await page.locator('#preferences li button').click();
  await expect(link).toHaveCount(0);
  await page.locator('#preferences details summary').click();
  await page.locator('#reset-preferences').click();
  await expect(saved).toHaveCount(0);
  expect(await page.evaluate(() => ({...localStorage}))).toEqual({other:'untouched'});
});

test('blocked and malformed local storage leave default calendar usable', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('bongoponji-calendar', '{');
    localStorage.setItem('bongoponji-bookmarks',JSON.stringify([null, {city:'kolkata',region:'west-bengal',date:'2027-02-29'}]));
  });
  await page.reload();
  await expect(page.locator('#preferences li')).toHaveCount(0);
  await page.addInitScript(() => Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));
  await page.reload();
  await page.locator('#preferences > summary').click();
  await page.locator('#bookmark').click();
  await expect(page.locator('#preferences [role=status]')).toContainText('যাচ্ছে না');
  await expect(page.locator('.daily-hero')).toBeVisible();
});

for (const path of ['/', '/panjika/tomorrow/?city=dhaka', '/widgets/embed/?mode=festival&festival=pohela-boishakh']) {
  test('relative output expires when returning after midnight on ' + path, async ({page}) => {
    await page.goto(path);
    await expect(page.locator('main time').first()).toBeVisible();
    await page.context().setOffline(true);
    await page.clock.setFixedTime(new Date(Date.now() + 86400000));
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(page.locator('aside[data-day]')).toBeVisible();
    await expect(page.locator('main time')).toHaveCount(0);
  });
}

test('an open daily page expires at Kolkata midnight without a navigation', async ({page}) => {
  await page.goto('/panjika/today/');
  const serverDay = await page.locator('aside[data-day]').getAttribute('data-day');
  await page.clock.install({time: new Date(serverDay + 'T23:59:45+05:30')});
  await page.reload();
  await expect(page.locator('.daily-hero')).toBeVisible();
  await page.clock.fastForward(16000);
  await expect(page.locator('aside[data-day]')).toBeVisible();
  await expect(page.locator('.daily-hero')).toHaveCount(0);
});

test('widget guide keeps both subscriptions copyable and noindexed', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/widgets/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  await expect(page.locator('footer [google-favorites-btn][data-label="source"] + a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator('head script[async][src="https://news.google.com/swg/js/v1/publisher.js"]')).toHaveCount(1);
  await expect(page.locator('#subscribe + p')).toContainText('সূর্যোদয়ের তিথি উপবাস বা পূজার তারিখ নয়');
  const feeds = page.locator('[data-calendar-feed]');
  await expect(feeds).toHaveCount(2);
  for (const [index, path] of ['/panjika/kolkata.ics', '/holidays/west-bengal.ics'].entries()) {
    const feed = feeds.nth(index);
    const webcal = 'webcal://bongoponji.com' + path;
    const https = 'https://bongoponji.com' + path;
    await expect(feed.locator('a[href^="webcal:"]')).toHaveAttribute('href', webcal);
    await expect(feed.locator('a[href^="https:"]')).toHaveAttribute('href',
      'https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(webcal));
    await expect(feed.locator('a[download]')).toHaveAttribute('href', path);
    await expect(feed.locator('input[readonly]')).toHaveValue(https);
    await feed.locator('button').click();
    await expect(feed.locator('[role="status"]')).toHaveText('ঠিকানা কপি হয়েছে।');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(https);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
