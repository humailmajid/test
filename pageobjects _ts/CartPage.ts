import {  expect,Page, Locator } from '@playwright/test';
export class CartPage
{
    page: Page;
    cartProducts: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
    checkout: Locator;
constructor(page:Page)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");

}

async VerifyProductIsDisplayed(productName: string)
{
   
    const productLocator = this.getProductLocator(productName);
    try {
        await productLocator.waitFor({ timeout: 10000, state: 'visible' });
        const bool = await productLocator.isVisible();
        expect(bool).toBeTruthy();
    } catch (e) {
        console.error(`Product "${productName}" not found in cart. Cart may be empty.`);
        throw e;
    }

}

async Checkout()
{
    await this.checkout.click();
}

getProductLocator(productName: string): Locator
{
    // Use XPath for case-insensitive text matching
    return  this.page.locator(`//h3[contains(translate(text(), 'abcdefghijklmnopqrstuvwxyz', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'), '${productName.toUpperCase()}')]`);
}

}
module.exports = {CartPage};