import { expect } from '@playwright/test';
import { InventoryPage } from '../src/pages/inventory-page';
import { test as authenticatedTest } from '../src/fixtures';

authenticatedTest('products are sorted from lowest to highest price', async ({
  authenticatedPage: page,
}) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortPriceLowToHigh();
  const prices = await inventoryPage.readDisplayedPrices();

  expect(prices.length, 'The product list should contain prices.').toBeGreaterThan(
    0,
  );
  expect(
    prices.every(Number.isFinite),
    'Every displayed product price should be a valid number.',
  ).toBe(true);
  expect(
    prices,
    'Prices should be in ascending order after selecting Price (low to high).',
  ).toEqual([...prices].sort((left, right) => left - right));
});
