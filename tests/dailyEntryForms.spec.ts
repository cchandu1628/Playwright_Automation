import { expect, Page, test } from "@playwright/test";
import path from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

// test("Testing data entry form", async ({ page }) => {
//   await page.goto("https://testautomationpractice.blogspot.com/");
//   await page.locator("input[id='name']").fill("Vijay");
//   await page
//     .locator("input[placeholder ='Enter EMail']")
//     .fill("vijay@gmail.com");
//   await page.locator("input[placeholder='Enter Phone']").fill("7878393989");
//   await page
//     .locator("//label[text()='Address:']/following-sibling::textarea")
//     .fill("Yerrupalem");

//   const maleCheckbox = page.locator("input[id='male']");
//   await maleCheckbox.check();
//   await expect(maleCheckbox).toBeChecked();

//   const femaleCheckbox = page.locator("input[id='female']");
//   await expect(femaleCheckbox).not.toBeChecked();

//   await page.waitForTimeout(2000);
// });

// test("dropdown", async ({ page }) => {
//   await page.waitForTimeout(2000);
//   await page.locator("#country").selectOption("brazil");
//   await page.locator("#country").scrollIntoViewIfNeeded();
//   await page.locator("#colors").selectOption("Green");
//   await page.waitForTimeout(2000);
// });

test("dynamic start and stop button", async ({ page }) => {
  const startButton = page.getByText("START"); //Start button
  const stopButton = page.getByText("STOP"); //stop button

  await page.getByText("START").scrollIntoViewIfNeeded();

  // check start button is visible and enabled
  await expect(startButton).toBeVisible();
  await expect(startButton).toBeEnabled();

  await startButton.click();

  await page.waitForTimeout(2000);

  // check stop button is visible and enabled
  await expect(stopButton).toBeVisible();
  await expect(stopButton).toBeEnabled();

  await stopButton.click();
});

test("Upload single file", async ({ page }) => {
  const filePath = path.resolve("files/excel.xlsx");
});
