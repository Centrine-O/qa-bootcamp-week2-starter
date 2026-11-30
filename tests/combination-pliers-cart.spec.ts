import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { parseCurrencyToCents } from '../utils/currency';

const API_URL = 'https://api.practicesoftwaretesting.com';
let cartId: string | undefined;

test.afterEach(async ({ request }) => {
  if (cartId) {
    const response = await request.delete(`${API_URL}/carts/${cartId}`);
    expect(response.status()).toBe(204);
    cartId = undefined;
  }
});

test('adding 2 Combination Pliers shows 2 on the cart icon and verifies the line total', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.searchFor('Combination Pliers');
  await homePage.openProduct('Combination Pliers');
  await expect(productPage.heading('Combination Pliers')).toBeVisible();

  const unitPriceCents = await productPage.readUnitPriceCents();

  await productPage.setQuantity(2);

  const cartCreated = page.waitForResponse(
    (response) => response.url() === `${API_URL}/carts` && response.request().method() === 'POST'
  );
  await productPage.addToCart();
  cartId = (await (await cartCreated).json()).id;

  await expect(homePage.cartBadge).toHaveText('2');

  await homePage.openCart();
  await expect(cartPage.lineItem('Combination Pliers')).toBeVisible();
  await expect(cartPage.quantityFor('Combination Pliers')).toHaveValue('2');

  const lineTotal = cartPage.lineTotalFor('Combination Pliers');
  await expect(lineTotal).toBeVisible();
  await expect
    .poll(async () => parseCurrencyToCents(await lineTotal.textContent()))
    .toBe(unitPriceCents * 2);
});
