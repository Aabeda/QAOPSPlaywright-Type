# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClienAppPO.spec.ts >> @Web Client App login
- Location: tests\ClienAppPO.spec.ts:5:1

# Error details

```
ReferenceError: page is not defined
```

```
Error: locator.waitFor: Test ended.
Call log:
  - waiting for locator('.card-body b').first() to be visible

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../pageobjects/LoginPage';
  3  |  
  4  |  
  5  | test('@Web Client App login', async ({ page }) => {
  6  |    //js file- Login js, DashboardPage
  7  |    const email = "shabiali09@gmail.com";
  8  |    const password = "Shabi@li786"
  9  |    const productName = 'zara coat 3';
  10 |    const products = page.locator(".card-body");
  11 |    const loginpage = new LoginPage(page);
  12 |    loginpage.goTo();
  13 |    loginpage.validLogin(email, password);
  14 | 
> 15 |    await page.locator(".card-body b").first().waitFor();
     |                                               ^ Error: locator.waitFor: Test ended.
  16 |    const titles = await page.locator(".card-body b").allTextContents();
  17 |    console.log(titles); 
  18 |    const productCount = await products.count();
  19 |    for (let i=0; i<productCount; i++){
  20 |         if (await products.nth(i).locator("b").textContent() === productName) {
  21 |             await products.nth(i).locator("text= Add To Cart").click();
  22 |             break;
  23 |         }
  24 |    }
  25 |    await page.locator('[routerlink*=cart').click();
  26 | 
  27 |     await page.locator("div li").first().waitFor();
  28 |     const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
  29 |     expect(bool).toBeTruthy();
  30 |     await page.locator('text="Checkout"').click();
  31 | 
  32 |     await page.getByPlaceholder('Select Country').pressSequentially("ind", {delay:100});
  33 |     const dropdown = page.locator(".ta-results");
  34 |     await dropdown.waitFor();
  35 |     const optionsCount = await dropdown.locator("button").count();
  36 |     for (let i=0; i<optionsCount; i++){
  37 |         const text = await dropdown.locator("button").nth(i).textContent();
  38 |         if (text?.trim() === "India") {
  39 |             await dropdown.locator("button").nth(i).click();
  40 |             break;
  41 |         }
  42 |     }
  43 |     expect(page.locator(".user__name [type='text']")).toHaveText("anshika");
  44 |     await page.locator(".action__submit").click();
  45 |     await page.locator(".hero-primary").waitFor();
  46 |     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  47 |     const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  48 |     console.log(orderId);
  49 | 
  50 |     await page.locator("button[routerlink*='myorders']").click();
  51 |     await page.locator("tbody").waitFor();
  52 |     const rows = page.locator("tbody tr");
  53 | 
  54 |     for (let i=0; i<await rows.count(); i++){
  55 |         const rowOrderId = await rows.nth(i).locator("th").textContent();
  56 |         if (orderId && rowOrderId?.trim() === orderId.trim()) {
  57 |             await rows.nth(i).locator("td").first().click();
  58 |             break;
  59 |         }
  60 |     }
  61 | 
  62 |     const orderIdDetails = await page.locator(".col-text").textContent();
  63 |     expect(orderIdDetails).toContain(orderId);
  64 | 
  65 | })
```