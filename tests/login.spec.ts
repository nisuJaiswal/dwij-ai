import { expect, test } from "@playwright/test";
import { loginScenarios } from "../src/data/login-scenarios";
import { LoginPage } from "../src/pages/login-page";

for (const scenario of loginScenarios) {
  test(`login: ${scenario.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(scenario.username, scenario.password);

    if (scenario.expected.kind === "products") {
      await expect(
        page.getByText("Products", { exact: true }),
        "A valid standard user should reach the product list.",
      ).toBeVisible();
    } else {
      await expect(
        loginPage.errorMessage,
        `Login should show: ${scenario.expected.message}`,
      ).toHaveText(scenario.expected.message);
    }
  });
}
