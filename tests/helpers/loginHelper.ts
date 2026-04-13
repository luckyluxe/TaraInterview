import { Page } from '@playwright/test';
import loginCredentials from '../fixtures/loginCredentials';

/**
 * Performs login to the Demo App.
 */
export async function login(page: Page): Promise<void> {
  await page.goto(loginCredentials.url);

  // Fill username and password fields
  await page.getByLabel('Username').fill(loginCredentials.email);
  await page.getByLabel('Password').fill(loginCredentials.password);

  // Click the Sign in button
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Wait for navigation away from login
  await page.waitForTimeout(2000);
}
