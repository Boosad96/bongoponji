import { expect, test } from '@playwright/test';

test('birthday data stays in the calculator and future reminders require opt-in', async ({page}) => {
  await page.clock.setFixedTime(new Date('2026-12-14T04:00:00Z'));
  await page.goto('/tools/bengali-birthday/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  const requests: string[] = [];
  page.on('request', request => {
    if (/^https?:/.test(request.url())) requests.push(request.url());
  });
  await page.context().setOffline(true);
  await page.locator('#personal-date').fill('২০২০-০৪-১৪');
  await page.locator('#birthday-calculator button').click();
  await expect(page.locator('#birthday-result')).toContainText('১ বৈশাখ');
  const local = () => page.evaluate(() => JSON.stringify(localStorage));
  expect(await local()).not.toContain('personal');
  const [png] = await Promise.all([page.waitForEvent('download'),page.locator('#birthday-result + div [data-image]').click()]);
  expect(png.suggestedFilename()).toBe('bongoponji.png');
  await page.locator('#birthday-result + div [data-remind]').click();
  expect(await local()).toContain('2027-04-14');
  expect(await local()).not.toMatch(/2020|২০২০|১৪২৭/);
  await page.locator('#personal-method').selectOption('gregorian');
  await expect(page.locator('#birthday-result')).toBeEmpty();
  await page.locator('#remember-method').check();
  expect(page.url()).toMatch(/\/tools\/bengali-birthday\/$/);
  expect(requests).toEqual([]);
  await page.context().setOffline(false);
  await page.goto('/tools/age-calculator/');
  await expect(page.locator('#personal-date')).toHaveValue('');
  await expect(page.locator('#personal-method')).toHaveValue('gregorian');
  await expect(page.locator('#local-dates')).toContainText('১৪ এপ্রিল');
  await page.locator('#local-dates button').click();
  await page.locator('#remember-method').uncheck();
  expect(await local()).not.toContain('personal');
});

test('anniversary and wedding results work offline even if browser storage is blocked', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window,'localStorage',{ get() { throw new Error('blocked'); } }));
  await page.clock.setFixedTime(new Date('2027-04-13T18:10:00Z'));
  await page.goto('/tools/age-calculator/');
  await page.context().setOffline(true);
  await page.locator('#occasion').selectOption('anniversary');
  await page.locator('#personal-date').fill('2020-04-14');
  await page.locator('#birthday-calculator button').click();
  await expect(page.locator('#birthday-result')).toContainText('পরের বার্ষিকী');
  await page.locator('#birthday-result + div [type=reset]').click();
  await expect(page.locator('#date-label')).toHaveText('গ্রেগরিয়ান জন্মতারিখ');
  await expect(page.locator('#personal-date')).toHaveValue('');
  await page.locator('#wedding-date').fill('২০২৭-০৪-১৫');
  await page.locator('#wedding button').click();
  await expect(page.locator('#wedding-result')).toContainText('আর ১ দিন');
  await page.locator('#wedding-result + div [data-remind]').click();
  await expect(page.locator('#personal-status')).toContainText('সংরক্ষণ করা যাচ্ছে না');
});

test('converter gates solar dates and invalid conversions cannot be exported', async ({page}) => {
  await page.goto('/tools/date-converter/');
  await page.context().setOffline(true);
  await page.locator('#to-bengali button').click();
  await expect(page.locator('#bengali-result')).toContainText('১ বৈশাখ');
  const [file] = await Promise.all([
    page.waitForEvent('download', { timeout: 5000 }),
    page.locator('#bengali-result + div [data-image]').click(),
  ]);
  expect(file.suggestedFilename()).toBe('bongoponji.png');
  await page.locator('#conversion-method').selectOption('solar');
  await expect(page.locator('.converter-grid')).toBeHidden();
  await expect(page.locator('#conversion-scope')).toContainText('যাচাই চলছে');
  await page.locator('#conversion-method').selectOption('civil');
  await expect(page.locator('#bengali-result')).toBeEmpty();
  await page.locator('#to-bengali input').fill('2019-10-15');
  await page.locator('#to-bengali button').click();
  await expect(page.locator('#bengali-result + div [data-image]')).toBeHidden();
  await page.locator('#to-gregorian [name=year]').fill('১৪৩৪');
  await page.locator('#to-gregorian [name=day]').fill('৩২');
  await page.locator('#to-gregorian button').click();
  await expect(page.locator('#gregorian-result')).toContainText('সঠিক');
});

test('discovery exactly matches the public readers without JavaScript', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false});
  await page.goto('/calendar/');
  const published = await page.locator('.day-verified').evaluateAll(items => items.map(li => {
    const labels = [...li.querySelectorAll('span')].map(span => span.textContent ?? '');
    const field = (prefix: string) => labels.find(label => label.startsWith(prefix))?.slice(prefix.length);
    return [li.getAttribute('data-date'), field('কলকাতার তিথি '), field('কলকাতার নক্ষত্র ')];
  }));
  await page.goto('/festivals/');
  expect(published).toHaveLength(88);
  expect(await page.locator('#discover-days li').evaluateAll(items => items.map(li => [
    li.getAttribute('data-iso'), li.querySelector('span')?.textContent, li.getAttribute('data-star'),
  ]))).toEqual(published);
  const festivals = await page.locator('.festival-list a').evaluateAll(items => items.map(link => link.getAttribute('href')));
  expect(festivals).toHaveLength(3);
  expect(await page.locator('#discover-days [data-event]').evaluateAll(items =>
    items.map(link => link.getAttribute('href')))).toEqual(festivals);
  await page.close();
});

test('discovery combines exact day, week, month, star and tithi and respects holds offline', async ({page}) => {
  await page.clock.setFixedTime(new Date('2027-04-13T18:45:00Z'));
  await page.setViewportSize({width:320,height:820});
  await page.goto('/festivals/#discovery');
  await page.context().setOffline(true);
  const visible = page.locator('#discover-days li:visible');
  const date = page.locator('#discover-date');
  await expect(page.locator('#discover-next')).toContainText('আর ১ দিন');
  await date.fill('2027-04-15');
  await expect(visible).toHaveCount(1);
  await expect(visible).toContainText('পয়লা বৈশাখ');
  await page.locator('#discover-period').selectOption('week');
  expect(await visible.evaluateAll(items => items.map(li => li.getAttribute('data-iso'))))
    .toEqual(['2027-04-13','2027-04-14','2027-04-15','2027-04-16']);
  await page.locator('#discover-period').selectOption('month');
  await expect(visible).toHaveCount(10);
  await page.locator('#discover-star').selectOption('পুষ্যা');
  await expect(visible).toHaveCount(1);
  await page.locator('#discover-event').selectOption('only');
  await expect(visible).toHaveCount(1);
  await page.locator('#discover-tithi').selectOption('একাদশী');
  await expect(visible).toHaveCount(0);
  await expect(page.locator('#discover-next')).toBeHidden();
  await page.locator('#discover-filter button').click();
  await expect(visible).toHaveCount(88);
  for (const iso of ['2026-12-09','2027-01-31','2027-08-05']) {
    await date.fill(iso);
    await expect(visible).toHaveCount(0);
    await expect(page.locator('#discover-count')).toContainText('অমিল');
    await expect(page.locator('#discover-next')).toBeHidden();
  }
  await date.fill('2026-12-04');
  await expect(page.locator('#discover-count')).toContainText('মিল নেই');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
