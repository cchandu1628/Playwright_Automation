import { test, expect, Page } from "@playwright/test";

async function login(page: Page, username: string, password: string) {
  await page.goto("https://www.saucedemo.com");
  await expect(page.getByText("Swag Labs")).toBeVisible();
  await page.getByPlaceholder("Username").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#login-button").click();
}

test("Launch the application", async ({ page }) => {
  await login(page, "standard_user", "secret_sauce");
});

test("Login with Invalid creds", async ({ page }) => {});
