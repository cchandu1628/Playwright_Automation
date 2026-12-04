import { test, expect, Page } from "@playwright/test";

async function login(page: Page, username: string, password: string) {
  await page.goto("https://www.saucedemo.com");
  await expect(page.getByText("Swag Labs")).toBeVisible();
  await page.getByPlaceholder("Username").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#login-button").click();
}

test("Launch the application", async ({ page }) => {
  await login(page, "standard_user", "secret_sauce"); //calling of a funtion

  await expect(page.getByText("Products")).toBeVisible();

  await page
    .locator(".product_sort_container")
    .selectOption("Price (low to high)");

  await page.waitForTimeout(2000);

  await expect(page.getByText("Price (low to high)")).toHaveText(
    "Price (low to high)",
  );
});
