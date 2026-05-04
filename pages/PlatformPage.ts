import { Locator, Page } from '@playwright/test';

export class PlatformPage {
  readonly flipCards: Locator;

  constructor(private page: Page) {
    this.flipCards = page.locator('.platform-card-wrapper');
  }

  async goto(): Promise<void> {
    await this.page.goto('/platform');
    await this.dismissCookieBanner();
  }

  async revealCardText(index: number): Promise<string> {
    const card = this.flipCards.nth(index);
    await card.getByRole('button', { name: /flip/i }).first().click();
    const back = card.locator('.platform-card__back');
    await back.waitFor({ state: 'visible' });
    return back.innerText();
  }

  private async dismissCookieBanner(): Promise<void> {
    const acceptButton = this.page.locator('#CookieReportsPanel a.wscrOk');

    if (await acceptButton.isVisible({ timeout: 10000 }).catch(() => false)) {
      await acceptButton.click();
      await this.page.locator('#CookieReportsPanel').waitFor({ state: 'hidden' });
    }
  }
}
