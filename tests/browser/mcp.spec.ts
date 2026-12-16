import { expect, test } from '@playwright/test';
import listing from '../../metadata/listing.json' with { type: 'json' };

test('MCP setup copies only the public endpoint and exposes all client instructions by keyboard', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async (text: string) => { document.body.dataset.copied = text; } },
  }));
  await page.goto(listing.urls.documentation);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(listing.serverInfo.title);
  const endpoint = listing.serverInfo.websiteUrl + listing.urls.endpoint;
  await page.locator('#copy-endpoint').click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', endpoint);
  await page.getByRole('link', { name: 'Read in English' }).click();
  await expect(page.locator('#english')).toBeInViewport();
  for (const item of listing.install) {
    const summary = page.locator('#install').getByText(item.client, { exact: true });
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText(item.en, { exact: true })).toBeVisible();
    if (item.code) await expect(page.getByText(item.code.replace('{endpoint}', endpoint), { exact: true })).toBeVisible();
  }
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
});
