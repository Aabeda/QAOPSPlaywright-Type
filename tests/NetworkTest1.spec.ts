import {test, expect, Route} from "@playwright/test";
import { customTest } from "../utils/Fixture";
const fakePayLoadOrders = { data: [], message: "No Orders" };

customTest("Network Response Intercept", async ({ authenticatedPage }: any) => {
    authenticatedPage.goto("https://rahulshettyacademy.com/client");
      //Browser send request-> API gives response ->{}-> Response renders on browser
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
        async (route: Route) => {
            const response = await route.fetch();
            await route.fulfill({response, json : fakePayLoadOrders})
             
        }
    )
    await authenticatedPage.locator("button[routerlink*='myorders']").click();

    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await authenticatedPage.locator(".mt-4").textContent());

});