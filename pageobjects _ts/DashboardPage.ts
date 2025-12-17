import {Page, Locator } from '@playwright/test';
export class DashboardPage
{
    page: Page;
    products: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
constructor(page: Page)
{
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");

}

async searchProductAddCart(productName: string)
{
     await this.page.waitForSelector('.card-body', { timeout: 60000 });
        const titles = await this.productsText.allTextContents();
        console.log("Available products:", titles);
        console.log("Looking for product:", productName);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            const title = (await this.products.nth(i).locator("b").textContent())?.trim().toUpperCase();
            console.log(`Comparing: "${title}" === "${productName.toUpperCase()}"`);
            if (title === productName.toUpperCase()) {
                console.log("Product found! Adding to cart...");
                // add to cart: use a robust locator for the button text
                const addButton = this.products.nth(i).locator('button:has-text("Add To Cart")');
                await addButton.waitFor({ state: 'visible', timeout: 10000 });
                await addButton.click();
                console.log("Product added to cart!");
                break;
            }
        }
}

async navigateToOrders()
{
    await this.orders.click();
}


async navigateToCart()
{
    await this.cart.click();
}

}
