import { bn } from '../../src/lib/dates';
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test('the calendar explains a conflict and links to the public evidence limits', async ({page}) => {
  await page.setViewportSize({width:320,height:844});
  await page.goto('/calendar/2027/january/');
  await page.locator('button:has(time[datetime="2027-01-31"])').click();
  const panel = page.getByRole('dialog');
  await expect(panel).toContainText('অমিল');
  await expect(panel).not.toContainText('কলকাতার তিথি');
  await panel.locator('a.button').click();
  await expect(page.locator('.summary')).toHaveAttribute('data-status','CONFLICT');
  await page.locator('.provenance summary').click();
  await page.locator('.provenance a[href="/sources/#coverage"]').click();
  const release = JSON.parse(readFileSync('src/data/daily.v1.json', 'utf8'));
  await expect(page.locator('#coverage')).toContainText(bn(release.records.length) + ' দিন');
  await expect(page.locator('tr:has(a[href="/calendar/2027/january/"])')).toContainText('২৩/৩১');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.locator('#coverage a[href="/corrections/"]').click();
  await expect(page.locator('main')).toContainText('সংশোধন নথিভুক্ত হয়নি');
});

test('unsupported local timings stay separate from civil values and Kolkata records', async ({page}) => {
  await page.goto('/panjika/today/?city=dhaka&date=2027-01-01');
  await expect(page.locator('.civil-label')).toHaveAttribute('data-status','RULE-BASED CIVIL');
  await expect(page.locator('.summary')).toHaveAttribute('data-status','UNSUPPORTED');
  await expect(page.locator('.solar,.lunar,.elements')).toHaveCount(0);
  await page.locator('.summary a[href*="city=kolkata"]').first().click();
  await expect(page.locator('.summary')).toHaveAttribute('data-status','VERIFIED');
  await page.locator('.provenance summary').click();
  await expect(page.locator('.provenance')).toContainText('pausha');
  await page.goto('/panjika/today/?date=2020-01-01');
  await expect(page.locator('.summary')).toHaveAttribute('data-status','PENDING');
  await expect(page.locator('.solar,.lunar,.elements')).toHaveCount(0);
});
