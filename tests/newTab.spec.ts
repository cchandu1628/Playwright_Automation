import { expect, Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

test("New Tab", async ({ page }) => {
  await page.getByText("Mouse Hover").scrollIntoViewIfNeeded();
  const newTabPromise = page.waitForEvent("popup");
  await page.getByText("New Tab").click();

  const newTab = await newTabPromise;
  await page.waitForLoadState();

  await expect(newTab).toHaveURL("https://www.pavantestingtools.com/");
  await newTab.close();
  await page.bringToFront();
});

// import { expect, test } from "@playwright/test";

// test.beforeEach(async ({ page }) => {
//   await page.goto("https://testautomationpractice.blogspot.com/");
// });

// test("New Tab", async ({ page }) => {
//   await page.getByText("Mouse Hover").scrollIntoViewIfNeeded();

//   // Listen for the popup event
//   const newTabPromise = page.waitForEvent("popup");

//   // Click the button that opens a new tab
//   await page.getByText("New Tab").click();

//   // Capture the new tab
//   const newTab = await newTabPromise;

//   // Wait for the new tab to load
//   await newTab.waitForLoadState("domcontentloaded");

//   // Validate URL
//   await expect(newTab).toHaveURL("https://www.pavantestingtools.com/");

//   // Close the new tab
//   await newTab.close();

//   // Return to the parent tab
//   await page.bringToFront();
// });
