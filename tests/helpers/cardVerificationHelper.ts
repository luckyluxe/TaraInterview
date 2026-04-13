import { Page, expect } from '@playwright/test';

/**
 * Verifies a card exists in the expected column with the expected tags.
 */
export async function verifyCard(
  page: Page,
  cardTitle: string,
  expectedColumn: string,
  expectedTags: string[]
): Promise<void> {
  // Each column is a div with an h2 header followed by card children
  // Find the column that has the expected header text
  const column = page.locator('div.bg-gray-50', {
    has: page.locator('h2', { hasText: expectedColumn }),
  });

  // Verify the card title exists within that column
  const card = column.locator('h3', { hasText: cardTitle });
  await expect(card).toBeVisible({ timeout: 5000 });

  // Verify tags within the card's parent container
  const cardContainer = card.locator('..');
  for (const tag of expectedTags) {
    await expect(cardContainer.locator('span', { hasText: tag })).toBeVisible({ timeout: 5000 });
  }
}
