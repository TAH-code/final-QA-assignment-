import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Tests', () => {

  let homePage: HomePage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {

    homePage = new HomePage(page);
    cartPage = new CartPage(page);

    await homePage.gotoHome();
    await page.waitForLoadState('networkidle');

    await homePage.openFirstProduct();
    await page.waitForLoadState('networkidle');
  });

  test('Add Product To Cart', async ({ page }) => {

    await cartPage.addToCart();

    await expect(page.locator('[data-test="cart-quantity"]'))
      .toHaveText('1');
  });

  test('Remove Product From Cart', async ({ page }) => {
    await cartPage.addToCart();
    await cartPage.openCart();
    await cartPage.removeItem();

    // Use the actual locator that exists in the DOM
    await expect(page.locator('a.btn.btn-danger')).not.toBeVisible();
  });
});