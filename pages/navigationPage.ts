import { expect, Locator, Page } from "@playwright/test";

export class navigationPage {
  readonly page: Page;
  readonly menuitem: Locator;
  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuitem = page.locator(
      "span[class='oxd-text oxd-text--span oxd-main-menu-item--name']",
    );
    this.header = page.locator(".oxd-topbar-header-breadcrumb");
  }

  async clickmenu(menutext: string) {
    await this.menuitem.filter({ hasText: menutext }).click();
  }

  async verifyheader(menutext: string) {
    await expect(this.header.filter({ hasText: menutext })).toBeVisible();
  }
}
