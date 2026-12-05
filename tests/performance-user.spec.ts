import { expect, test } from '@playwright/test';
import { LoginPage } from '../src/pages/login-page';

test('performance glitch user can load the product list', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('performance_glitch_user', 'secret_sauce');

  await expect(
    page.getByText('Products', { exact: true }),
    'The performance user should eventually reach the product list.',
  ).toBeVisible();

  const products = page.locator('[data-test="inventory-item"]');
  await expect(products.first()).toBeVisible();
  await expect(products).not.toHaveCount(0);
});
