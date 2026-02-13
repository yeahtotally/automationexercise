import { Locator, Page } from '@playwright/test';

export class ViewCartPage {
  private page: Page;
  private cartTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.getByRole('table');
  }

  getProductTableRow(productTitle: string) {
    return this.cartTable.locator('tr').filter({ hasText: productTitle });
  }

  getProductDescription(productTitle: string) {
    return this.getProductTableRow(productTitle).locator('.cart_description').getByRole('heading');
  }

  getProductPrice(productTitle: string) {
    return this.getProductTableRow(productTitle).locator('.cart_price').getByRole('paragraph');
  }

  getProductQuantity(productTitle: string) {
    return this.getProductTableRow(productTitle).locator('.cart_quantity').getByRole('button');
  }

  async removeProductFromCart(productTitle: string) {
    await this.getProductTableRow(productTitle).locator('.cart_quantity_delete').click();
  }
}
