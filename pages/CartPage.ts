import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  lineItem(productName: string): Locator {
    return this.page.getByRole('row', { name: productName });
  }

  quantityFor(productName: string): Locator {
    return this.lineItem(productName).getByRole('spinbutton', {
      name: `Quantity for ${productName}`,
    });
  }

  lineTotalFor(productName: string): Locator {
    return this.lineItem(productName).getByRole('cell').nth(3);
  }
}