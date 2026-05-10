import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async addToCart() {
    const button = this.page.locator('[data-test="add-to-cart"]');
    await expect(button).toBeVisible();
    await button.click();
  }

  async openCart() {
    const cartButton = this.page.locator('[data-test="nav-cart"]');
    await expect(cartButton).toBeVisible();
    await cartButton.click();
    await this.page.waitForURL(/checkout/); // site goes to /checkout not /cart
  }

  async removeItem() {
    const deleteButton = this.page.locator('a.btn.btn-danger').first();
    await expect(deleteButton).toBeVisible();
    await deleteButton.click();
  }
}