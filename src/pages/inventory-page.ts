import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly inventoryItems: Locator;

  constructor(private readonly page: Page) {
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
  }

  get cartBadge(): Locator {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  async sortPriceLowToHigh(): Promise<void> {
    await this.page
      .locator('[data-test="product-sort-container"]')
      .selectOption('lohi');
  }

  async readDisplayedPrices(): Promise<number[]> {
    const priceTexts = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();
    return priceTexts.map((priceText) =>
      Number.parseFloat(priceText.replace(/[$,]/g, '')),
    );
  }

  async addFirstProductsToCart(count: number): Promise<number[]> {
    const availableCount = await this.inventoryItems.count();
    if (availableCount < count) {
      throw new Error(
        `Cannot add ${count} products: only ${availableCount} are listed.`,
      );
    }

    const selectedPrices: number[] = [];
    for (let index = 0; index < count; index += 1) {
      const item = this.inventoryItems.nth(index);
      const priceText = await item
        .locator('[data-test="inventory-item-price"]')
        .innerText();
      const price = Number.parseFloat(priceText.replace(/[$,]/g, ''));

      await item.getByRole('button', { name: 'Add to cart' }).click();
      selectedPrices.push(price);
    }

    return selectedPrices;
  }

  async openCart(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }
}
