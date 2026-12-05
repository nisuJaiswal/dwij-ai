import { expect, test as base, type Page } from '@playwright/test';

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await use(page);
  },
});

export { expect };
