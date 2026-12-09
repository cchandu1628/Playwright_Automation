import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";

test.beforeEach(async ({ page }) => {
  const loginpage = new LoginPage(page);

  await loginpage.goto();
  await loginpage.login("standard_user", "secret_sauce");
});

test("Login and verify product", async ({ page }) => {
  const loginpage = new LoginPage(page);
  loginpage.loginverification();
});

test("Logout and verify login page", async ({ page }) => {
  const logoutPage = new LogoutPage(page);

  await logoutPage.logout();
  await logoutPage.logoutVerification();
});
