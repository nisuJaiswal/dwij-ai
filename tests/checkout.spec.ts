import { expect, test } from '../src/fixtures';
import { CartPage } from '../src/pages/cart-page';
import { CheckoutPage } from '../src/pages/checkout-page';
import { InventoryPage } from '../src/pages/inventory-page';
import { OverviewPage } from '../src/pages/overview-page';

const SAUCEDEMO_TAX_RATE = 0.08;

test('checkout totals match the selected products and displayed tax', async ({
  authenticatedPage: page,
}) => {
  const inventoryPage = new InventoryPage(page);
  const selectedPrices = await inventoryPage.addFirstProductsToCart(2);
  await expect(inventoryPage.cartBadge).toHaveText('2');
  await inventoryPage.openCart();

  await new CartPage(page).startCheckout();
  await new CheckoutPage(page).enterInformation('Taylor', 'Tester', '10001');
  await expect(
    page.getByText('Checkout: Overview', { exact: true }),
  ).toBeVisible();

  const overviewPage = new OverviewPage(page);
  const itemTotal = await overviewPage.itemTotal();
  const tax = await overviewPage.tax();
  const finalTotal = await overviewPage.finalTotal();
  const selectedPriceTotal = Number(
    selectedPrices.reduce((total, price) => total + price, 0).toFixed(2),
  );
  const expectedTax = Number((itemTotal * SAUCEDEMO_TAX_RATE).toFixed(2));
  const expectedFinalTotal = Number((itemTotal + tax).toFixed(2));

  expect(
    [itemTotal, tax, finalTotal, ...selectedPrices].every(Number.isFinite),
    'All displayed checkout amounts and selected product prices should be valid numbers.',
  ).toBe(true);
  expect(
    itemTotal,
    'The item total should equal the sum of the two selected product prices.',
  ).toBe(selectedPriceTotal);
  expect(
    tax,
    'The displayed tax should equal 8% of the item total, rounded to the nearest cent.',
  ).toBe(expectedTax);
  expect(
    finalTotal,
    'The final total should equal the item total plus the displayed tax.',
  ).toBe(expectedFinalTotal);
});
