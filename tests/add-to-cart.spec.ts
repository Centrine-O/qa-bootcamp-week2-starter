import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

const API_URL = 'https://api.practicesoftwaretesting.com';

let cartId: string | undefined;

// Cleanup: deletes the cart the test created, even if the test fails
test.afterEach(async ({ request }) => {
  if (cartId) {
    const response = await request.delete(`${API_URL}/carts/${cartId}`);
    expect(response.status()).toBe(204);
    cartId = undefined;
  }
});

test('adding 3 Claw Hammers shows 3 on the cart icon and lists them in the cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.searchFor('Claw Hammer');
  await homePage.openProduct('Claw Hammer');
  await expect(productPage.heading('Claw Hammer')).toBeVisible();

  await productPage.setQuantity(3);

  // Start listening before the click so we can capture the new cart's id
  const cartCreated = page.waitForResponse(
    (response) => response.url() === `${API_URL}/carts` && response.request().method() === 'POST'
  );
  await productPage.addToCart();
  cartId = (await (await cartCreated).json()).id;

  await expect(homePage.cartBadge).toHaveText('3');

  await homePage.openCart();
  await expect(cartPage.lineItem('Claw Hammer')).toBeVisible();
  await expect(cartPage.quantityFor('Claw Hammer')).toHaveValue('3');
  
});