import { test, expect, Page } from "@playwright/test";

async function login(page: Page, username: string, password: string) {
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.waitForTimeout(2000);
  await page.locator("#login-button").click();
  await expect(page.getByText("Products")).toBeVisible();
}
async function addProducts(page: Page) {
  await page.locator(".product_sort_container").selectOption({ value: "lohi" });

  //timeout
  await page.waitForTimeout(2000);

  //Adding Product 1 to the cart
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await expect(page.locator("#remove-sauce-labs-backpack")).toBeVisible();

  //timeout
  await page.waitForTimeout(1000);

  //Adding Product 2 to the cart
  await page
    .locator('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]')
    .click();
  await expect(
    page.locator('[id="remove-test.allthethings()-t-shirt-(red)"]'),
  ).toBeVisible();
  await page.waitForTimeout(1000);

  //Adding Product 3 to the cart
  await page.locator("#add-to-cart-sauce-labs-fleece-jacket").click();
  await expect(page.locator("#remove-sauce-labs-fleece-jacket")).toBeVisible();
  await page.waitForTimeout(1000);

  //Checking cart items count
  await expect(page.locator(".shopping_cart_badge")).toHaveText("3");
}

async function checkout(page: Page) {
  //to the cart
  await page.locator(".shopping_cart_link").click();
  await expect(page.getByText("Your Cart")).toBeVisible();

  //timeout
  await page.waitForTimeout(2000);

  //removing one item from cart and checking the count
  await page.getByText("Remove").nth(0).click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("2");
  await page.locator("#checkout").click();

  //timeout
  await page.waitForTimeout(2000);

  await page.locator("#first-name").fill("Vijay");
  await page.locator("#last-name").fill("Chittaru");
  await page.getByPlaceholder("Zip/Postal Code").fill("507201");
  await page.waitForTimeout(2000);
  await page.locator("#continue").click();
}

async function finishOrder(page: Page) {
  await expect(page.locator(".summary_total_label")).toHaveText(
    "Total: $71.26",
  );
  await page.locator("#finish").click();
  await expect(page.getByText("Thank you for your order!")).toBeVisible();
  await page.waitForTimeout(2000);
  await page.getByText("Open Menu").click();
  await page.getByRole("button", { name: "Logout" }).click();
}

test("SauceDemoE2E", async ({ page }) => {
  await login(page, "standard_user", "secret_sauce");

  await addProducts(page);

  await checkout(page);

  await finishOrder(page);
});
