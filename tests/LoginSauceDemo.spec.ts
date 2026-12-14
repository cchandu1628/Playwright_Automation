import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import { AddToCartPage } from "../pages/AddToCartPage";
import * as allure from "allure-js-commons";

test.beforeEach(async ({ page }) => {
  const loginpage = new LoginPage(page);

  await allure.description("Launch and verify login");
  await allure.step("Hit the url", async () => {
    await loginpage.goto();
  });
  await allure.step("Enter Login credentials", async () => {
    await loginpage.login("standard_user", "secret_sauce");
  });
});

test("Login and verify product", async ({ page }) => {
  const loginpage = new LoginPage(page);
  await allure.description("Verify Products");
  await allure.step("Product should be displayed", async () => {
    await loginpage.loginverification();
  });
});

test("Verify add to cart functionality", async ({ page }) => {
  const addToCart = new AddToCartPage(page);

  await allure.description("Verify add to cart functionality");
  await allure.step("Add product to cart", async () => {
    await addToCart.addProductToCart();
  });
  await allure.step("Verify products in cartItems page", async () => {
    await addToCart.cartItems();
  });

  await addToCart.checkOut();
  await addToCart.orderDetails();
  await addToCart.backToHomePage();
});

test.afterEach("Logout and verify login page", async ({ page }) => {
  const logoutPage = new LogoutPage(page);

  await logoutPage.logout();
  await logoutPage.logoutVerification();
});
