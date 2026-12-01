import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';

const BASE_URL = 'https://practicesoftwaretesting.com';

test('home page has the expected title', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page).toHaveTitle('Practice Software Testing - Toolshop - v5.0');
});

test('searching for pliers only returns pliers', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor('pliers');

  await expect(homePage.searchCaption).toContainText('pliers');
  await expect(homePage.productNames.first()).toContainText(/pliers/i, { timeout: 15_000 });
  await expect(homePage.productNames.filter({ hasNotText: /pliers/i })).toHaveCount(0);
});

test('invalid login shows an error message', async ({ page }) => {
  await page.goto(`${BASE_URL}/auth/login`);

  await page.getByLabel('Email address').fill('nobody@example.com');
  await page.getByRole('textbox', { name: 'Password *' }).fill('WrongPassword123!');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Invalid email or password')).toBeVisible();
});
