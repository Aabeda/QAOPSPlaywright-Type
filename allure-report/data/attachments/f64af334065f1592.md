# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClienAppPO-copy.spec.ts >> Client App login
- Location: tests\ClienAppPO-copy.spec.ts:5:2

# Error details

```
ReferenceError: DashboardPage is not defined
```

# Test source

```ts
  1  | const {LoginPage} = require('./LoginPage');
  2  | // const {DashboardPage} = require('./DashboardPage');
  3  | // const {OrdersHistoryPage} = require('./OrdersHistoryPage');
  4  | // const {OrdersReviewPage} = require('./OrdersReviewPage');
  5  | // const {CartPage} = require('./CartPage');
  6  | class POManager
  7  | {
  8  | constructor(page)
  9  | {
  10 |     this.page = page;
  11 |     this.loginPage = new LoginPage(this.page);
> 12 |     this.dashboardPage = new DashboardPage(this.page);
     |                              ^ ReferenceError: DashboardPage is not defined
  13 |     this.ordersHistoryPage = new OrdersHistoryPage(this.page);
  14 |     this.ordersReviewPage = new OrdersReviewPage(this.page);
  15 |     this.cartPage = new CartPage(this.page);
  16 | 
  17 | 
  18 | }
  19 | 
  20 | getLoginPage()
  21 | {
  22 |     return this.loginPage;
  23 | }
  24 | 
  25 | getCartPage()
  26 | {
  27 |     return this.cartPage;
  28 | }
  29 | 
  30 | getDashboardPage()
  31 | {
  32 |     return this.dashboardPage;
  33 | }
  34 | getOrdersHistoryPage()
  35 | {
  36 |     return this.ordersHistoryPage;
  37 | }
  38 | 
  39 | getOrdersReviewPage()
  40 | {
  41 |     return this.ordersReviewPage;
  42 | }
  43 | }
  44 | module.exports = {POManager};
```