import { AddToCartPage } from "../pages/AddToCartPage";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import { test as base } from "@playwright/test";

type PageFixtures = {
  loginPage: LoginPage;
  addToCartPage: AddToCartPage;
  logoutPage: LogoutPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  addToCartPage: async ({ page }, use) => {
    await use(new AddToCartPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
});

export { expect } from "playwright/test";
