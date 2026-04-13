import { Page, expect } from '@playwright/test';

export class BoardPage {
  constructor(private page: Page) {}

  async verifyCardInColumn(cardTitle: string, expectedColumn: string) {
    const column = this.page.locator('div.bg-gray-50', {
      has: this.page.locator('h2', { hasText: expectedColumn }),
    });
    await expect(column.locator('h3', { hasText: cardTitle })).toBeVisible({ timeout: 5000 });
  }

  async verifyCardTags(cardTitle: string, tags: string) {
    const expectedTags = tags.split(',').map((t) => t.trim());
    const card = this.page.locator('h3', { hasText: cardTitle });
    const cardContainer = card.locator('..');
    for (const tag of expectedTags) {
      await expect(cardContainer.locator('span', { hasText: tag })).toBeVisible({ timeout: 5000 });
    }
  }
}
