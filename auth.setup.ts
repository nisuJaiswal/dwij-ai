import path from "node:path";
import { expect, test as setup } from "@playwright/test";
import { LoginPage } from "./src/pages/login-page";

const authFile = path.join(__dirname, ".auth", "user.json");

setup("authenticate standard user for state reuse", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page.getByText("Products", { exact: true })).toBeVisible();

  await page.context().storageState({ path: authFile });
});
