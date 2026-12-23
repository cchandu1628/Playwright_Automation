import { expect, Locator, Page } from "@playwright/test";

export interface ContactData {
  street1: string;
  street2: string;
  city: string;
  state: string;
  zip: number;
  country: string;
  home: number | string;
  mobile: number;
  work: string | number;
  workemail: string;
  otheremail: string;
}

export class contactDetailsPage {
  readonly page: Page;
  readonly contactTab: Locator;
  readonly saveBtn: Locator;
  readonly toast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.contactTab = page.getByRole("link", { name: "Contact Details" });
    this.saveBtn = page.getByRole("button", { name: "Save" });
    this.toast = page.locator(".oxd-toast");
  }

  async openContactDetails() {
    await this.contactTab.click();
    await expect(
      this.page.getByRole("heading", { name: "Contact Details" }),
    ).toBeVisible();

    const street1 = this.page
      .locator(".oxd-input-group", {
        has: this.page.getByText("Street1", { exact: true }),
      })
      .locator("input");
  }

  async fillbyLabel(label: string, value: string | number | undefined) {
    //step 1: excel can give empty cells,
    const text = String(value ?? "").trim();

    //step 2"\ if excel cell is empty

    if (!text) return;

    const group = this.page.locator(".oxd-input-group", {
      has: this.page.getByText(label, { exact: true }),
    });
    await group.locator("input").clear();
    await group.locator("input").fill(text);
    await this.page.waitForTimeout(2000);
  }

  async selectcountry(country: string) {
    if (country) {
      await this.page.locator("div[class='oxd-select-text-input']").click();
      await this.page
        .locator(".oxd-select-text")
        .filter({ hasText: new RegExp("${country}$") })
        .click();
    }
  }

  async fillcontactDetails(data: ContactData) {
    await this.page.waitForTimeout(1000);

    await this.fillbyLabel("Street 1", data.street1);
    await this.fillbyLabel("Street 2", data.street2);
    await this.fillbyLabel("City", data.city);
    await this.fillbyLabel("State/Province", data.state);

    await this.fillbyLabel("Zip/Postal Code", data.zip);

    await this.selectcountry(data.country);

    await this.fillbyLabel("Home", data.home);

    await this.fillbyLabel("Mobile", data.mobile);

    await this.fillbyLabel("Work", data.work);

    await this.fillbyLabel("Work Email", data.workemail);
    await this.fillbyLabel("Other Email", data.otheremail);
  }

  async save() {
    await this.saveBtn.click();
    await expect(this.toast).toContainText("Succss", { timeout: 30_000 });
  }
}
