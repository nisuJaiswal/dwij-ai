import type { Page } from '@playwright/test';

export class OverviewPage {
  constructor(private readonly page: Page) {}

  async itemTotal(): Promise<number> {
    const text = await this.page
      .locator('[data-test="subtotal-label"]')
      .innerText();
    return Number.parseFloat(text.replace(/[^\d.]/g, ''));
  }

  async tax(): Promise<number> {
    const text = await this.page
      .locator('[data-test="tax-label"]')
      .innerText();
    return Number.parseFloat(text.replace(/[^\d.]/g, ''));
  }

  async finalTotal(): Promise<number> {
    const text = await this.page
      .locator('[data-test="total-label"]')
      .innerText();
    return Number.parseFloat(text.replace(/[^\d.]/g, ''));
  }
}
