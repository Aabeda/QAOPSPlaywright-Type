import {test, expect, BrowserContext } from '@playwright/test'
let webContext;

test.beforeAll( async({browser})=>{
    const context  =  await browser.newContext();
    const page     = await context.newPage()
    const email = "shabiali09@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Shabi@li786");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'})
    webContext = await browser.newContext({storageState:'state.json'})   
});

test("@Client APP login", async() => {
    const page  = await webContext.newPage();
    await page.pause();
    const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
})