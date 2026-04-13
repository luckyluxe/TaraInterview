import { test, expect } from '@playwright/test';
import testData from './fixtures/testData';
import { login } from './helpers/loginHelper';
import { navigateToProject } from './helpers/navigationHelper';
import { verifyCard } from './helpers/cardVerificationHelper';

test('Login flow verification', async ({ page }) => {
  await login(page);
  await page.waitForURL(/.*/, { timeout: 10000 });
  expect(page.url()).not.toContain('login');
});

testData.forEach((tc) => {
  test(`TC${tc.id}: ${tc.description}`, async ({ page }) => {
    await login(page);
    await navigateToProject(page, tc.project);
    await verifyCard(page, tc.cardTitle, tc.expectedColumn, tc.expectedTags);
  });
});
