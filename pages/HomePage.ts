import { Page } from '@playwright/test';

export class HomePage {

  constructor(private page: Page) {}

  async gotoHome() {

    await this.page.goto('/');

  }

  async openFirstProduct() {

    await this.page.locator(
      '[data-test="product-name"]'
    ).first().click();

  }

  async sortAZ() {

    await this.page.selectOption(
      '[data-test="sort"]',
      'name,asc'
    );

  }

  async sortPriceHighToLow() {

    await this.page.selectOption(
      '[data-test="sort"]',
      'price,desc'
    );

  }

}