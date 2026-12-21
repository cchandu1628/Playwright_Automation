import { expect, Locator, Page } from "@playwright/test";

export class orangeLogoutPage {
  readonly dropdownBtn: Locator;
  readonly logoutBtn: Locator;

  constructor(readonly page: Page) {
    this.page = page;
    this.dropdownBtn = page.locator(".oxd-userdropdown-tab");
    this.logoutBtn = page.getByText("Logout");
  }

  async logout() {
    await this.dropdownBtn.click();
    await this.logoutBtn.click();
  }
}
