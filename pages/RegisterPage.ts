import { Page } from '@playwright/test';

export class RegisterPage {

  constructor(private page: Page) {}

  async gotoRegister() {

    await this.page.goto('/auth/register');

  }

  async register(
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ) {

    await this.page.locator('#first_name')
      .fill(firstName);

    await this.page.locator('#last_name')
      .fill(lastName);

    await this.page.locator('#dob')
      .fill('2003-08-15');

    await this.page.locator('#street')
      .fill('Nablus Street');

    await this.page.locator('#postal_code')
      .fill('12345');

    await this.page.locator('#city')
      .fill('Nablus');

    await this.page.locator('#state')
      .fill('Palestine');

    await this.page.selectOption(
      '#country',
      'PS'
    );

    await this.page.locator('#phone')
      .fill('0599999999');

    await this.page.locator('#email')
      .fill(email);

    await this.page.locator('#password')
      .fill(password);

    await this.page.getByRole('button', {
      name: 'Register'
    }).click();

  }

}