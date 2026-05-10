import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {

  await page.goto('/auth/login');

  await page.locator('#email')
    .fill(process.env.EMAIL!);

  await page.locator('#password')
    .fill(process.env.PASSWORD!);

  await page.getByRole('button', {
    name: 'Login'
  }).click();

  await page.context().storageState({
    path: 'auth.json'
  });

});