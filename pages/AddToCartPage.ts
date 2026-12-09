import { expect, Locator, Page } from "@playwright/test";

export class AddToCartPage {
  readonly page: Page;
  readonly addProduct: Locator;
  readonly cartLink: Locator;
  readonly verifyProduct: Locator;
  readonly checkout: Locator;
  readonly verifyCheckout: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly verifyOrderDetails: Locator;
  readonly finishBtn: Locator;
  readonly backToHomeBtn: Locator;

  readonly verifyOrderConfirmation: Locator;

  constructor(page: Page) {
    this.page = page;

    this.addProduct = page.locator("#add-to-cart-sauce-labs-backpack");
    this.cartLink = page.locator(".shopping_cart_link");
    this.verifyProduct = page.locator(".inventory_item_name");
    this.checkout = page.locator("#checkout");
    this.verifyCheckout = page.getByText("Checkout: Your Information");
    this.firstName = page.locator("#first-name");
    this.lastName = page.locator("#last-name");
    this.postalCode = page.locator("#postal-code");
    this.continueBtn = page.locator("#continue");
    this.verifyOrderDetails = page.locator(".summary_total_label");

    this.finishBtn = page.locator("#finish");

    this.verifyOrderConfirmation = page.getByText("Thank you for your order!");
    this.backToHomeBtn = page.locator("#back-to-products");
  }

  async addProductToCart() {
    await this.addProduct.waitFor();
    await this.addProduct.click();
    await this.page.waitForTimeout(2000);
    await this.cartLink.click();
  }

  async cartItems() {
    await expect(this.verifyProduct).toHaveText("Sauce Labs Backpack");
    await this.page.waitForTimeout(2000);
    await this.checkout.click();
  }

  async checkOut() {
    await expect(this.verifyCheckout).toBeVisible();
    await this.firstName.fill("Vijay");
    await this.lastName.fill("CH");
    await this.postalCode.fill("507201");
    await this.page.waitForTimeout(2000);
    await this.continueBtn.click();
  }

  async orderDetails() {
    await expect(this.verifyOrderDetails).toBeVisible();
    await this.page.waitForTimeout(2000);
    await this.finishBtn.click();
  }
  async backToHomePage() {
    await expect(this.verifyOrderConfirmation).toBeVisible();
    await this.page.waitForTimeout(2000);
    await this.backToHomeBtn.click();
  }
}
