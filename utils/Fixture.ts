import { test as base, request, expect, type Page } from '@playwright/test';

const loginPayLoad = { userEmail: 'rahulshettyw@gmail.com', userPassword: 'Learning@830$3mK3' };
const orderPayLoad = {orders: [{ country: 'India', productOrderedId: '6960eac0c941646b7a8b3e68' }]};
 
// define fixture
type CustomFixtures = {
    authenticatedPage: Page;
    createOrder: { token: string; orderId: unknown };
    testDataForOrder: {
        productName: string;
        userEmail: string;
        userPassword: string;
    };
};

export const customTest = base.extend<CustomFixtures>({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill('shabiali09@gmail.com');
        await page.locator('#userPassword').fill('Shabi@li786');
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);

        await context.close();
    },
    createOrder : async({ request }, use)=>{
        // const apiContext = await request.newContext();
        const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data : loginPayLoad
            }
        )
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);

        // Create Order Api

        const orderResposnse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
            data : orderPayLoad,
            headers : {
                "content-type" : "application/json",
                "Authorization" : token
            }
        })
        const orderResposnseJson = await orderResposnse.json();
        const orderId = orderResposnseJson.orders;
        await use({token, orderId});

    },
     testDataForOrder : {
 
    productName : 'ADIDAS ORIGINAL',
    userEmail: 'rahulshettyw@gmail.com',
     userPassword: 'Learning@830$3mK3' 
 
  }
});