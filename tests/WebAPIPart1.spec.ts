import { test, expect, request } from '@playwright/test';
const requestPlayload = {"userEmail":"shabiali09@gmail.com","userPassword":"Shabi@li786"}
const orderPlayload = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token: string;
let orderId: string;

test.beforeAll( async()=> {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:requestPlayload
        })
    console.log(loginResponse.status());
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    token = loginResponseJson.token;
    console.log(token)
    
const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
        {
            data: orderPlayload,
            headers: {
                "content-type": "application/json",
                "Authorization": token
            }
        }
    );

    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson)
    orderId = orderResponseJson.orders[0]

});



test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   await page.addInitScript(value => {
    window.localStorage.setItem('token', value)
   }, token);

//      
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
//    await page.locator("#userEmail").fill(email);
//    await page.locator("#userPassword").fill("Shabi@li786");
//    await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
   const productCount = await products.count();
   for (let i=0; i<productCount; i++){
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
   }
   await page.locator('[routerlink*=cart]').click();

    await page.locator("div li").first().waitFor();
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();
    await page.locator('text="Checkout"').click();

    await page.getByPlaceholder('Select Country').pressSequentially("ind", {delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i=0; i<optionsCount; i++){
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text?.trim() === "India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    expect(page.locator(".user__name [type='text']").last()).toHaveText("shabiali09@gmail.com");
    await page.locator(".action__submit").click();
    await page.locator(".hero-primary").waitFor();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");

    for (let i=0; i<await rows.count(); i++){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId && rowOrderId?.trim() === orderId.trim()) {
            await rows.nth(i).locator("td").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderIdDetails).toContain(orderId);

});

//create order is success
test('@API Place the order', async ({page})=>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
 
 
    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (rowOrderId && orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    if (!orderIdDetails) throw new Error("Order ID details were not found");
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
