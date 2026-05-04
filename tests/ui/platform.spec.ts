import { expect, test } from '@playwright/test';
import { PlatformPage } from 'pages/PlatformPage';
import cardData from '../test-data/platform-cards.json';

type PlatformCardData = {
  cardIndex: number;
  title: string;
  expectedText: string;
};

const cards = cardData as PlatformCardData[];

for (const card of cards) {
  test(`flip card reveals expected text for ${card.title}`, async ({ page }) => {
    const platform = new PlatformPage(page);
    await platform.goto();

    const text = normalizeText(await platform.revealCardText(card.cardIndex));
    const expectedText = normalizeText(card.expectedText);

    expect(text).toContain(expectedText);
  });
}

function normalizeText(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}
