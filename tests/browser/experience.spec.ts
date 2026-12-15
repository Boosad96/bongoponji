import { expect, test } from '@playwright/test';

test('compact month keeps its approved list readable without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled:false, viewport:{width:320,height:844} });
  await page.goto('/calendar/2027/january/');
  const table = page.locator('table.calendar');
  await expect(table.locator('time')).toHaveCount(31);
  expect(await table.evaluate(node => node.clientHeight)).toBeLessThan(550);
  await page.locator('.records summary').click();
  await expect(page.locator('[data-date="2027-01-01"]')).toContainText('কলকাতার তিথি');
  await expect(page.locator('[data-date="2027-01-31"]')).toHaveCount(0);
  await page.close();
});

test('date dialog stays scoped to the selected day and returns keyboard focus', async ({ page }) => {
  await page.setViewportSize({width:320,height:844});
  await page.goto('/calendar/2027/january/');
  const first = page.locator('button:has(time[datetime="2027-01-01"])');
  const dialog = page.getByRole('dialog');
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toContainText('কলকাতার তিথি');
  await expect(dialog.locator('a.button')).toHaveAttribute('href', /date=2027-01-01/);
  await page.keyboard.press('Escape');
  await expect(first).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('button:has(time[datetime="2027-01-09"])')).toBeFocused();
  await expect(page.locator('.calendar button[tabindex="0"]')).toHaveCount(1);
  await page.locator('button:has(time[datetime="2027-01-31"])').click();
  await expect(dialog).toContainText('প্রকাশিত হয়নি');
  await expect(dialog).not.toContainText('কলকাতার তিথি');
  await dialog.locator('a.button').click();
  await expect(page.locator('.summary')).toContainText('অমিল');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
});

test('month markers follow the local day either side of Dhaka midnight', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-27T18:15:00Z'));
  for (const [city, date] of [['kolkata','2026-11-27'],['dhaka','2026-11-28']]) {
    await page.goto('/?city=' + city + '&month=2026-11');
    await expect(page.locator('button[aria-haspopup=dialog]').first()).toBeVisible();
    await expect(page.locator('td[aria-current=date] time')).toHaveAttribute('datetime',date);
  }
  await page.goto('/calendar/2026/november/');
  await expect(page.locator('td[aria-current=date] time')).toHaveAttribute('datetime','2026-11-28');
});

test('search handles Bengali text, ASCII years, empty results and escape', async ({ page }) => {
  await page.goto('/');
  const open = page.getByRole('button',{name:'খুঁজুন',exact:true});
  await open.click();
  const input = page.getByRole('searchbox');
  await input.fill('২০২৭ জানুয়ারি');
  await expect(page.locator('#finder li a')).toHaveAttribute('href','/calendar/2027/january/');
  await input.fill('example-no-match');
  await expect(page.locator('#finder [role=status]')).toContainText('পাওয়া যায়নি');
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await input.fill('2027 জানুয়ারি');
  await page.locator('#finder li a').click();
  await expect(page).toHaveURL(/calendar\/2027\/january\/$/);
});

test('tool feedback clears on reset and sharing uses a clean URL', async ({ page }) => {
  await page.goto('/tools/date-converter/');
  await page.locator('#to-bengali input').fill('2027-02-29');
  await page.locator('#to-bengali button').click();
  await expect(page.locator('#bengali-result')).toContainText('সঠিক');
  await page.getByRole('button',{name:'আবার শুরু করুন'}).click();
  await expect(page.locator('#bengali-result')).toBeEmpty();
  await page.goto('/festivals/shivaratri/2027/?from=calendar');
  await page.locator('#share-festival').click();
  await expect(page.getByRole('dialog').locator('input')).toHaveValue(/\/festivals\/shivaratri\/2027\/$/);
});

test('published navigation ends in 2030 while previous direct queries still work', async ({ page }) => {
  await page.goto('/?month=2030-12');
  await expect(page.locator('.month-nav [aria-label="পরের মাস"]')).toHaveCount(0);
  await page.goto('/?month=2031-01');
  await expect(page.locator('caption')).toContainText('জানুয়ারি ২০৩১');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);
});

test('annual grid leaves room for date numerals and verified markers at 320px', async ({ page }) => {
  await page.setViewportSize({width:320,height:844});
  await page.goto('/calendar/2027/');
  await expect(page.locator('.calendar button')).toHaveCount(365);
  await page.evaluate(() => document.fonts.ready);
  const collisions = await page.locator('.calendar i').evaluateAll(markers => markers.filter(marker => {
    const numeral = marker.parentElement!.querySelector('span')!;
    return numeral.getBoundingClientRect().right > marker.getBoundingClientRect().left;
  }).map(marker => marker.parentElement!.getAttribute('datetime')));
  expect(collisions).toEqual([]);
  const first = await page.locator('.calendar button').first().boundingBox();
  expect(first!.width).toBeGreaterThanOrEqual(44);
  expect(first!.height).toBeGreaterThanOrEqual(44);
});

test('the date picker preserves location and uses a noindex query', async ({ page }) => {
  await page.goto('/panjika/today/?city=dhaka');
  await page.locator('input[type=date]').fill('2027-04-14');
  await page.getByRole('button', {name:'দেখুন',exact:true}).click();
  await expect(page.locator('.date-panel time')).toHaveAttribute('datetime','2027-04-14');
  await expect(page.locator('.date-panel')).toContainText('Asia/Dhaka');
  await expect(page.locator('.civil-label')).toContainText('১ বৈশাখ ১৪৩৪');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);
});

test('verified countdown follows Kolkata midnight even after a suspended tab resumes', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-02-10T18:29:00Z'));
  await page.goto('/festivals/saraswati-puja/2027/');
  const countdown = page.locator('[data-festival-countdown]');
  await expect(countdown).toHaveText('আর ১ দিন');
  for (const [instant, label] of [
    ['2027-02-10T18:30:00Z', 'উৎসব আজ'],
    ['2027-02-11T18:30:00Z', 'এই বছরের উৎসব হয়ে গেছে।'],
  ]) {
    await page.clock.setFixedTime(new Date(instant));
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(countdown).toHaveText(label);
  }
});

test('mobile menu and finder support touch, Escape and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const menu = page.locator('.mobile-menu summary');
  const box = await menu.boundingBox();
  expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44);
  await menu.tap();
  const links = page.locator('.mobile-menu nav a');
  await expect(links.first()).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(links.first()).toBeHidden();
  await page.locator('[data-open=finder]').tap();
  const dialog = page.locator('#finder');
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(node => getComputedStyle(node).animationName)).toBe('none');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-open=finder]')).toBeFocused();
});
