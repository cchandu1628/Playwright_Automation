import { test, expect } from "@playwright/test";

test("Launch the application", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await expect(page.getByText("Swag Labs")).toBeVisible();

  await page.locator("#user-name").fill("standard_user");
  await page.getByPlaceholder("password").fill("secret_sauce");
  await page.getByText("Login").click();
  await expect(page.getByText("Products")).toBeVisible();
  await page.waitForTimeout(3000);
});
