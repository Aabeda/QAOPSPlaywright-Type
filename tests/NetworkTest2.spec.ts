import { expect, Route, type Page } from '@playwright/test';
import { customTest } from '../utils/Fixture';

customTest("Network Intercept", async({ authenticatedPage} :any) => {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator(".card-body b").first().waitFor();
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", {
        route: async(route: Route) => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
    })
    await authenticatedPage.locator("button:has-text('View')").first().click();
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();

})