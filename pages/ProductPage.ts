import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly unitPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityInput = page.getByRole('spinbutton', { name: 'Quantity' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.unitPrice = page.locator('[data-test="unit-price"]');
  }

  heading(name: string): Locator {
    return this.page.getByRole('heading', { level: 1, name, exact: true });
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async readUnitPriceCents(): Promise<number> {
    await this.unitPrice.waitFor();
    const text = await this.unitPrice.textContent();
    const digits = text?.replace(/[^0-9]/g, '');

    if (!digits) {
      throw new Error(`Unable to read a unit price from "${text}"`);
    }

    return Number(digits);
  }
}