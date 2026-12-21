# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginOrange.spec.ts >> navigate menu
- Location: tests\loginOrange.spec.ts:25:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.oxd-topbar-header-breadcrumb').filter({ hasText: 'Leave' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.oxd-topbar-header-breadcrumb').filter({ hasText: 'Leave' }) with timeout 5000ms
  - waiting for locator('.oxd-topbar-header-breadcrumb').filter({ hasText: 'Leave' })
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/auth/logout" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  - Test ended.

```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  | export class navigationPage {
  4  |   readonly page: Page;
  5  |   readonly menuitem: Locator;
  6  |   readonly header: Locator;
  7  | 
  8  |   constructor(page: Page) {
  9  |     this.page = page;
  10 |     this.menuitem = page.locator(
  11 |       "span[class='oxd-text oxd-text--span oxd-main-menu-item--name']",
  12 |     );
  13 |     this.header = page.locator(".oxd-topbar-header-breadcrumb");
  14 |   }
  15 | 
  16 |   async clickmenu(menutext: string) {
  17 |     await this.menuitem.filter({ hasText: menutext }).click();
  18 |   }
  19 | 
  20 |   async verifyheader(menutext: string) {
> 21 |     await expect(this.header.filter({ hasText: menutext })).toBeVisible();
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  22 |   }
  23 | }
  24 | 
```