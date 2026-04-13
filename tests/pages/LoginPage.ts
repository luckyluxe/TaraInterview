import { Page } from '@playwright/test';
import loginCredentials from '../fixtures/loginCredentials';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(loginCredentials.url);
  }

  async login() {
    await this.goto();
    await this.page.getByLabel('Username').fill(loginCredentials.email);
    await this.page.getByLabel('Password').fill(loginCredentials.password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
    await this.page.waitForTimeout(2000);
  }
}
