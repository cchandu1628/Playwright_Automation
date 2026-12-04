import { expect, Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

test("Simple alert", async ({ page }) => {
  page.once("dialog", async (dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toBe("I am an alert box!");
    await page.waitForTimeout(2000);
    await dialog.accept();
  });
  await page.getByText("Mouse Hover").scrollIntoViewIfNeeded();
  await page.getByText("Simple Alert").click();
  await page.waitForTimeout(2000);
});
