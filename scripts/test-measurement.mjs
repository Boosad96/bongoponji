// Exercise both packaged builds with a simulated apex. No browser requests reach Google or the live site.
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const preview = Number(process.argv[2] || 8795);
const apex = Number(process.argv[3] || 8796);
const origin = 'https://bongoponji.com';
const property = 'G-WYKF4P7K3L';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const context = await browser.newContext({ serviceWorkers: 'block', baseURL: origin });
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  const tags = [];
  let port = preview;
  page.on('pageerror', error => errors.push(error.message));
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin || url.origin === 'https://review.example') {
      const response = await context.request.get('http://127.0.0.1:' + port + url.pathname + url.search, {maxRedirects:0});
      return route.fulfill({response});
    }
    if (url.href === 'https://news.google.com/swg/js/v1/publisher.js') {
      return route.fulfill({ contentType: 'text/javascript', body: '/* inert Favorites publisher */' });
    }
    if (url.href === 'https://www.googletagmanager.com/gtag/js?id=' + property) {
      tags.push(request.headers().referer);
      return route.fulfill({contentType:'text/javascript', body:'/* deliberately inert */'});
    }
    errors.push(url.origin);
    return route.abort();
  });
  const data = () => page.evaluate(() => (window.dataLayer || []).map(entry => Array.from(entry)));
  const events = async () => (await data()).filter(([kind]) => kind === 'event').map(([,name,params]) => {
    assert.deepEqual(params, {send_to:property});
    return name;
  });
  const queue = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('bongoponji-utility-events') || '[]'));
  await page.goto('/');
  assert.deepEqual(await data(), []);
  await page.goto('https://review.example/festivals/shivaratri/2027/?from=private#selection');
  await page.click('#share-festival');
  assert.equal(await page.inputValue('#share-options input'), origin + '/festivals/shivaratri/2027/');
  assert.deepEqual(await data(), []);
  port = apex;
  await page.goto('https://review.example/');
  assert.deepEqual(await data(), []);
  await page.goto('/widgets/embed/?mode=month');
  assert.deepEqual(await data(), []);
  await page.evaluate(() => new Promise(resolve => {
    const frame = document.createElement('iframe');
    frame.onload = () => resolve(true);
    frame.src = '/calendar/';
    document.body.append(frame);
  }));
  assert.equal(await page.frames()[1].evaluate(() => !!window.dataLayer), false);

  await page.goto('/tools/date-converter/');
  await page.fill('#to-bengali input','2027-02-29');
  await page.click('#to-bengali button');
  assert.deepEqual(await queue(), []);
  await page.fill('#to-bengali input','2027-04-14');
  await page.locator('#to-bengali button').dblclick();
  await page.goto('/tools/bengali-birthday/');
  await page.fill('#personal-date','2000-01-17');
  await page.selectOption('#occasion', 'anniversary');
  await page.click('#birthday-calculator button');
  await page.selectOption('#occasion', 'birthday');
  await page.click('#birthday-calculator button');
  assert.deepEqual((await queue()).map(([name]) => name), ['converter_success','birthday_success']);
  assert.doesNotMatch(JSON.stringify(await queue()), /2000-01-17|2027-04-14/);
  assert.deepEqual(tags, []);
  await page.evaluate(() => {
    const key = 'bongoponji-utility-events';
    const rows = JSON.parse(sessionStorage.getItem(key));
    rows.push(['private text', Date.now()],['share_intent',Date.now()-1800001]);
    sessionStorage.setItem(key,JSON.stringify(rows));
  });
  await page.goto('/?q=private-search#private', {referer:origin + '/?date=2000-01-17'});
  assert.deepEqual(tags,[undefined]);
  assert.deepEqual(await queue(), []);
  assert.deepEqual((await data()).filter(([kind]) => kind === 'config'), [
    ['config',property,{page_location:origin + '/',page_referrer:origin + '/'}],
  ]);
  assert.deepEqual(await events(),['converter_success','birthday_success']);
  await page.click('[data-open=finder]');
  await page.fill('#finder input','ajker tithi');
  await page.evaluate(() => {
    document.querySelector('#finder-results a').target = 'result';
    const frame = document.createElement('iframe');
    frame.name = 'result';
    document.body.append(frame);
  });
  await page.locator('#finder-results a').first().click();
  assert.equal((await events()).at(-1),'search_selection');
  assert.doesNotMatch(JSON.stringify(await data()), /ajker|private|2000-01-17/);

  await page.goto('/festivals/kali-puja/2027/');
  assert.deepEqual(await events(), []);
  await page.goto('/festivals/pohela-boishakh/2027/');
  await page.click('#share-festival');
  await page.evaluate(() => {
    dispatchEvent(new Event('appinstalled'));
    dispatchEvent(new Event('appinstalled'));
  });
  assert.deepEqual(await events(), ['verified_festival_open','share_intent','pwa_install']);
  await page.goto('/widgets/');
  await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{value:{writeText:async () => {throw Error();}},configurable:true}));
  await page.locator('[data-widget] button').first().click();
  assert.deepEqual(await events(), []);
  await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{value:{writeText:async () => {}}}));
  await page.locator('[data-widget] button').first().click();
  assert.deepEqual(await events(), ['widget_copy']);

  await page.addInitScript(() => {
    window.showSaveFilePicker = async () => ({
      createWritable: async () => ({
        write: async file => { if (!file.size) throw Error('empty'); },
        close: async () => { if (!window.saveAllowed) throw Error('failed close'); },
      }),
    });
  });
  await page.goto('/calendar/2027/january/');
  await page.locator('.calendar button').first().click();
  await page.keyboard.press('Escape');
  await page.click('[data-print]');
  await page.check('[data-save-location] input');
  const save = async () => {
    await page.click('[data-output=png]');
    await page.waitForSelector('[data-output=png]:enabled');
  };
  await save();
  assert.deepEqual(await events(), ['calendar_navigation']);
  await page.evaluate(() => { window.saveAllowed = true; });
  await save();
  await page.uncheck('[data-save-location] input');
  await Promise.all([page.waitForEvent('download'),save()]);
  assert.deepEqual(await events(), ['calendar_navigation','download_complete','download_handoff']);
  const previous = tags.length;
  await page.addInitScript(() => Object.defineProperty(navigator,'globalPrivacyControl',{value:true}));
  await page.goto('/');
  assert.deepEqual(await data(), []);
  assert.equal(tags.length, previous);
  assert.deepEqual(errors, []);
  console.log('Mocked GA4 scope, exclusions, privacy, event outcomes and deduplication passed.');
} finally {
  await browser.close();
}
