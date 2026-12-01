import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';

test('CO-12: searching for "hammer" only shows products with hammer in the name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor('hammer');

  await expect(homePage.searchCaption).toContainText('hammer');
  await expect(homePage.productNames.first()).toContainText(/hammer/i, { timeout: 15_000 });
  await expect(homePage.productNames.filter({ hasNotText: /hammer/i })).toHaveCount(0);
});
