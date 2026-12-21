import * as allure from "allure-js-commons";
import test from "@playwright/test";
import { orangeLoginPage } from "../pages/organgeLoginPage";
import { orangeLogoutPage } from "../pages/orangeLogoutPage";
import { navigationPage } from "../pages/navigationPage";

test.beforeEach("login to the orange and validate logo", async ({ page }) => {
  const orangeLogin = new orangeLoginPage(page);
  await allure.description("Launch and verify login");
  await allure.step("Hit the url", async () => {
    await orangeLogin.goto();
  });
  await allure.step("Enter Login credentials", async () => {
    await orangeLogin.login("Admin", "admin123");
  });
});

test("Verify Login", async ({ page }) => {
  const orangeLogin = new orangeLoginPage(page);
  await allure.step("validate logo", async () => {
    await orangeLogin.validateURL();
  });
});

test.only("navigate menu", async ({ page }) => {
  let navigation = new navigationPage(page);
  navigation.clickmenu("Leave");
  navigation.verifyheader("Leave");
});

test.afterEach("Logout from the orange", async ({ page }) => {
  const orangeLogout = new orangeLogoutPage(page);
  await allure.description("Logout and Verify");
  await allure.step("Click the logout dropdown Button", async () => {
    await orangeLogout.logout();
  });
});
