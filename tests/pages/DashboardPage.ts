import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async navigateToProject(projectName: string) {
    await this.page.getByRole('button', { name: projectName }).click();
    await this.page.waitForTimeout(1000);
  }
}
