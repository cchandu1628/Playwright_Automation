import * as allure from "allure-js-commons";
import { test, expect } from "../fixtures/baseTest";

test.beforeEach(async ({ loginPage }) => {
  await allure.description("Launch and verify login");
  await allure.step("Hit the url", async () => {
    await loginPage.goto();
  });
  await allure.step("Enter Login credentials", async () => {
    await loginPage.login("standard_user", "secret_sauce");
  });
});

test("Login and verify product", async ({ loginPage }) => {
  await allure.description("Verify Products");
  await allure.step("Product should be displayed", async () => {
    await loginPage.loginverification();
  });
});

test("Verify add to cart functionality", async ({ addToCartPage }) => {
  await allure.description("Verify add to cart functionality");
  await allure.step("Add product to cart", async () => {
    await addToCartPage.addProductToCart();
  });
  await allure.step("Verify products in cartItems page", async () => {
    await addToCartPage.cartItems();
  });

  await allure.step(
    "Checkout cart items and enter address details",
    async () => {
      await addToCartPage.checkOut();
    },
  );
  await allure.step("Verifying order details", async () => {
    await addToCartPage.orderDetails();
  });
  await allure.step("Back to Home Page functionality", async () => {
    await addToCartPage.backToHomePage();
  });
});

test.afterEach("Logout and verify login page", async ({ logoutPage }) => {
  await allure.step("Verifying logout functionality", async () => {
    await logoutPage.logout();
    await logoutPage.logoutVerification();
  });
});
