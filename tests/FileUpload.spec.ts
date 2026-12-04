import { expect, Page, test } from "@playwright/test";
import path from "path";

test.beforeEach(async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
});

test("Upload single file", async ({ page }) => {
  await page.getByText("Static Web Table").scrollIntoViewIfNeeded();
  //   const filePath = path.resolve("files/excel.xlsx");
  await page.locator("#singleFileInput").setInputFiles("files/excel.xlsx");

  await page.getByRole("button", { name: "Upload Single File" }).click();

  await expect(page.locator("#singleFileStatus")).toContainText("excel.xlsx");
  await page.waitForTimeout(2000);
});

test.only("Multiple file upload", async ({ page }) => {
  const files = [
    path.resolve("files/file.txt"),
    path.resolve("files/sample.pdf"),
  ];
  await page.getByText("Static Web Table").scrollIntoViewIfNeeded();
  await page.locator("#multipleFilesInput").setInputFiles(files);
  await page.getByRole("button", { name: "Upload Multiple Files" }).click();
  await expect(page.locator("#multipleFilesStatus")).toContainText("file.txt");
  await expect(page.locator("#multipleFilesStatus")).toContainText(
    "sample.pdf",
  );
  await page.waitForTimeout(2000);
});
