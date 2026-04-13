import { test, expect } from '@playwright/test';
import testData from '../fixtures/testData';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { BoardPage } from '../pages/BoardPage';

test('Login flow verification', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  expect(page.url()).not.toContain('login');
});

testData.forEach((tc) => {
  test(`TC${tc.id}: ${tc.description}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const boardPage = new BoardPage(page);

    await loginPage.login();
    await dashboardPage.navigateToProject(tc.project);
    await boardPage.verifyCardInColumn(tc.cardTitle, tc.expectedColumn);
    await boardPage.verifyCardTags(tc.cardTitle, tc.expectedTags);
  });
});
