import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { invalidUsers } from '../utils/invalidUsers';

test.describe('Login Tests', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await loginPage.gotoLogin();

  });

  test('Valid Login', async ({ page }) => {
    await loginPage.login(process.env.EMAIL!, process.env.PASSWORD!);
    await expect(page).toHaveURL(/dashboard|account/); // matches either
  });

  invalidUsers.forEach((user) => {

    test(`Invalid Login ${user.email}`,
      async ({ page }) => {

      await loginPage.login(
        user.email,
        user.password
      );

      await expect(
        page.locator('.alert')
      ).toBeVisible();

    });

  });

});