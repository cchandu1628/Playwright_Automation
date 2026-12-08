import { expect, Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

// test("Handling Static table", async ({ page }) => {
//   await page.getByText("Dynamic Web Table").scrollIntoViewIfNeeded();
//   await page.waitForTimeout(2000);
//   const table = page.locator("table[name=BookTable]");

//   await expect(table.locator("tr")).toHaveCount(7);

//   await expect(table.locator("th")).toHaveCount(4);

//   await expect(table.locator("td")).toHaveCount(24);

//   await expect(table.locator("th")).toHaveText([
//     "BookName",
//     "Author",
//     "Subject",
//     "Price",
//   ]);
// });

// test("Verify subject in the table", async ({ page }) => {
//   const subject = page.locator("table[name=BookTable] tr td:nth-child(3)");

//   await expect(subject).toHaveText([
//     "Selenium",
//     "Java",
//     "Javascript",
//     "Selenium",
//     "JAVA",
//     "Javascript",
//   ]);
// });

test.only("select desktop computer from the pagination table", async ({
  page,
}) => {
  const pageCount = await page.locator("#pagination li a").count();
  let desktopComputer = page.getByText("Desktop Computer");
  for (let i = 0; i < pageCount; i++) {
    if ((await desktopComputer.count()) == 0) {
      await page.locator("#pagination li a").nth(i).click();
      await page.waitForTimeout(2000);
      expect(desktopComputer).toBeVisible();
    }
  }
});
