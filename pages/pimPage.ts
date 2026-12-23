import { expect, Locator, Page } from "@playwright/test";

export class PIMPage {
  readonly page: Page;
  readonly menuitem: Locator;
  readonly saveBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuitem = page.locator(
      "span[class='oxd-text oxd-text--span oxd-main-menu-item--name']",
    );
    this.saveBtn = page.getByRole("button", { name: "Save" });
  }

  async clickmenu(menutext: string) {
    await this.menuitem.filter({ hasText: menutext }).click();
  }

  inputtextbox(name: string): Locator {
    return this.page.locator(`input[name="${name}"]`);
  }

  async AddEmployeeDetails() {
    await this.inputtextbox("firstName").fill("Shivah");
    await this.inputtextbox("middleName").fill("Shivah");
    await this.inputtextbox("lastName").fill("Shivah");
    await this.inputtextbox("firstName").fill("Shivah");
    await this.page.waitForTimeout(2000);
    await this.saveBtn.click();
    await this.page.waitForTimeout(2000);
  }
}
