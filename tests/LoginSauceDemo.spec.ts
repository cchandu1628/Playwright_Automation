import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import { AddToCartPage } from "../pages/AddToCartPage";

test.beforeEach(async ({ page }) => {
  const loginpage = new LoginPage(page);

  await loginpage.goto();
  await loginpage.login("standard_user", "secret_sauce");
});

test("Login and verify product", async ({ page }) => {
  const loginpage = new LoginPage(page);
  await loginpage.loginverification();
});

test("Verify add to cart functionality", async ({ page }) => {
  const addToCart = new AddToCartPage(page);
  await addToCart.addProductToCart();
  await addToCart.cartItems();
  await addToCart.checkOut();
  await addToCart.orderDetails();
  await addToCart.backToHomePage();
});

test.afterEach("Logout and verify login page", async ({ page }) => {
  const logoutPage = new LogoutPage(page);

  await logoutPage.logout();
  await logoutPage.logoutVerification();
});
