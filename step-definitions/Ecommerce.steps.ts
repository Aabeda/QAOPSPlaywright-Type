import { Given, When, Then, Before, After } from "@cucumber/cucumber";
import { Browser, chromium, Page, expect } from "@playwright/test";
import { CustomWorld } from "./CustomWorld";


Given('a login to the ecommerce application with {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
    //   const username = "anshika@gmail.com";
    //  const password = "Iamking@000"
    const productName = 'Zara Coat 4';
    const loginPage = this.poManger.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
});

When('Add a {string} to the cart', async function (this: CustomWorld, productName: string) {
    // const poManager = new POManager(page);
    const dashboardPage = this.poManger.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed to the cart', async function (this:CustomWorld, productName: string){
    const cartPage = this.poManger.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('Enter valid details and Place the order', async function (this: CustomWorld) {
    const ordersReviewPage = this.poManger.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    this.orderId = (await ordersReviewPage.SubmitAndGetOrderId())!;
    console.log(this.orderId);
});

Then('Verify order is present in the OrderHistory', async function(this: CustomWorld) {
    const dashboardPage = this.poManger.getDashboardPage();
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManger.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId.toString());
    expect(await ordersHistoryPage.getOrderId()).toBe(this.orderId);
})