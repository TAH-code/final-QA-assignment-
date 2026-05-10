import { test } from '@playwright/test';

import { RegisterPage } from '../pages/RegisterPage';

test.describe('Register Tests', () => {

  test('Register New User',
    async ({ page }) => {

    const registerPage =
      new RegisterPage(page);

    await registerPage.gotoRegister();

    const uniqueEmail =
      `tasbeeh${Date.now()}@gmail.com`;

    await registerPage.register(
      'Tasbeeh',
      'Test',
      uniqueEmail,
      'Test123!'
    );

  });

});