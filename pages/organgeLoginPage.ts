import { expect, Locator, Page } from "@playwright/test";

export class orangeLoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly logo: Locator;

  constructor(readonly page: Page) {
    this.page = page;
    this.username = page.getByPlaceholder("username");
    this.password = page.getByPlaceholder("Password");
    this.loginBtn = page.getByRole("button", { name: "Login" });
    this.logo = page.getByAltText("client brand banner");
  }

  async goto() {
    await this.page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
      { waitUntil: "domcontentloaded" },
    );
  }

  async login(uname: string, pwd: string) {
    await this.username.fill(uname);
    await this.password.fill(pwd);
    await this.loginBtn.click();

    try {
      await this.password.waitFor({ state: "visible", timeout: 2000 });
      await this.password.fill(pwd);
    } catch {
      console.log("Pop up didn't appear");
    }
  }

  async validateURL() {
    await expect(this.page).toHaveURL(/dashboard/);
    //
  }
}
