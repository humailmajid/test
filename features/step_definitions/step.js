const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// 1. Login Step
Given('when user login with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

  this.loginPage = this.poManager.getLoginPage();

  await this.loginPage.goTo();
  await this.loginPage.validLogin(username, password);
});

When('user adds product {string} to the cart', async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  this.productName = productName;
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then('fill the details to proceeds the order', async function () {
  const cartPage = this.poManager.getCartPage();

  await cartPage.VerifyProductIsDisplayed(this.productName);

  await cartPage.Checkout();
});

When('user proceeds to checkout and places the order', async function () {
  const ordersReviewPage = this.poManager.getOrdersReviewPage();

  await ordersReviewPage.searchCountryAndSelect("pak", "Pakistan");

  this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log("Order ID generated:", this.orderId);
});

Then('verify order is successfully placed and order id is generated', async function () {
  await this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();

  await ordersHistoryPage.searchOrderAndSelect(this.orderId);

  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});






Given('when user login to Ecommerce2 with {string} and {string}', async function (username, password) {
  const userName = this.page.locator('#username');
  const signIn = this.page.locator("#signInBtn");
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  await userName.type(username);
  await this.page.locator("[type='password']").type(password);
  await signIn.click();


});


Then('verify error message is displayed for invalid login attempt', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});