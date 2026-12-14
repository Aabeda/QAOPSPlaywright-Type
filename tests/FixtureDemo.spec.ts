import { customTest } from "../utils/Fixture";
import { expect } from "@playwright/test";



customTest("Fixture Demo", async({authenticatedPage, createOrder}: any) => {
    authenticatedPage.goto("https://rahulshettyacademy.com/client");
    authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
})