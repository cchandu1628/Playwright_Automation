# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginOrange.spec.ts >> Verify Login
- Location: tests\loginOrange.spec.ts:17:1

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Test source

```ts
  1  | import * as allure from "allure-js-commons";
  2  | import { test, expect } from "../fixtures/baseTest";
  3  | import { orangeLoginPage } from "../pages/organgeLoginPage";
  4  | import { orangeLogoutPage } from "../pages/orangeLogoutPage";
  5  | 
> 6  | test.beforeEach("login to the orange and validate logo", async ({ page }) => {
     |      ^ Test timeout of 30000ms exceeded while running "beforeEach" hook.
  7  |   const orangeLogin = new orangeLoginPage(page);
  8  |   await allure.description("Launch and verify login");
  9  |   await allure.step("Hit the url", async () => {
  10 |     await orangeLogin.goto();
  11 |   });
  12 |   await allure.step("Enter Login credentials", async () => {
  13 |     await orangeLogin.login("Admin", "admin123");
  14 |   });
  15 | });
  16 | 
  17 | test("Verify Login", async ({ page }) => {
  18 |   const orangeLogin = new orangeLoginPage(page);
  19 |   await allure.step("validate logo", async () => {
  20 |     await orangeLogin.validateLogo();
  21 |   });
  22 | });
  23 | 
  24 | test.afterEach("Logout from the orange", async ({ page }) => {
  25 |   const orangeLogout = new orangeLogoutPage(page);
  26 |   await allure.description("Logout and Verify");
  27 |   await allure.step("Click the logout dropdown Button", async () => {
  28 |     await orangeLogout.logout();
  29 |   });
  30 | });
  31 | 
```