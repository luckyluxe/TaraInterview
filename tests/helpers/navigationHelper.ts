import { Page } from '@playwright/test';

/**
 * Navigates to a specific project in the sidebar.
 */
export async function navigateToProject(page: Page, projectName: string): Promise<void> {
  const projectButton = page.getByRole('button', { name: projectName });
  await projectButton.click();
  await page.waitForTimeout(1000);
}
