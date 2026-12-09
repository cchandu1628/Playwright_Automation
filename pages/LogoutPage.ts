import { expect, Locator, Page } from "@playwright/test";

export class LogoutPage {
  readonly menuBtn: Locator;
  readonly logoutBtn: Locator;
  readonly loginBtn: Locator;

  constructor(readonly page: Page) {
    this.menuBtn = page.locator("#react-burger-menu-btn");
    this.logoutBtn = page.locator("#logout_sidebar_link");
    this.loginBtn = page.locator("#login-button");
  }

  async logout() {
    await this.menuBtn.click();
    await this.logoutBtn.click();
  }
  async logoutVerification() {
    await this.page.waitForTimeout(3000);
    await expect(this.loginBtn).toBeVisible();
  }
}
