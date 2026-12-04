import { expect, Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

test("Mouse Hover", async ({ page }) => {
  await page.getByText("Mouse Hover").scrollIntoViewIfNeeded();
  const mouseHover = page.getByText("Point Me");
  const mobiles = page.locator(".dropdown-content", { hasText: "Mobiles" });
  const laptops = page.locator(".dropdown-content", { hasText: "Laptops" });

  await expect(mobiles).toBeHidden();

  await mouseHover.hover();
  await page.waitForTimeout(2000);
  await expect(mobiles).toBeVisible();
  await expect(laptops).toBeVisible();

  await mobiles.click();
  await page.waitForTimeout(2000);
});
