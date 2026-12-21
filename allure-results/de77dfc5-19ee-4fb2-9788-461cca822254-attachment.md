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

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.oxd-userdropdown-tab')

```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  | export class orangeLoginPage {
  4  |   readonly username: Locator;
  5  |   readonly password: Locator;
  6  |   readonly loginBtn: Locator;
  7  |   readonly logo: Locator;
  8  | 
  9  |   constructor(readonly page: Page) {
  10 |     this.page = page;
  11 |     this.username = page.getByPlaceholder("username");
  12 |     this.password = page.getByPlaceholder("Password");
  13 |     this.loginBtn = page.getByRole("button", { name: "Login" });
  14 |     this.logo = page.getByAltText("client brand banner");
  15 |   }
  16 | 
  17 |   async goto() {
> 18 |     await this.page.goto(
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  19 |       "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  20 |       { waitUntil: "domcontentloaded", timeout: 100000 },
  21 |     );
  22 |   }
  23 | 
  24 |   async login(uname: string, pwd: string) {
  25 |     await this.username.fill(uname);
  26 |     await this.password.fill(pwd);
  27 |     await this.loginBtn.click();
  28 | 
  29 |     try {
  30 |       await this.password.waitFor({ state: "visible", timeout: 2000 });
  31 |       await this.password.fill(pwd);
  32 |     } catch {
  33 |       console.log("Pop up didn't appear");
  34 |     }
  35 |   }
  36 | 
  37 |   async validateLogo() {
  38 |     await this.page.waitForTimeout(5000);
  39 |     await this.logo.waitFor({ state: "visible" });
  40 |     await expect(this.logo).toBeVisible();
  41 |     await expect(this.logo).toHaveAttribute("alt", "client brand banner");
  42 |   }
  43 | }
  44 | 
```