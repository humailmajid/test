const { test, expect } = require('@playwright/test');




test('Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "humailmajid@gmail.com";
   const productName = 'Zara Coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("xcz7A9.2TtFTQZa");
   await page.locator("[value='Login']").click();
   // Wait for dashboard products to load before proceeding
   await page.waitForSelector('.card-body', { timeout: 30000 });
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      const title = (await products.nth(i).locator("b").textContent())?.trim().toUpperCase();
      if (title === productName.toUpperCase()) {
         //add to cart
         await products.nth(i).locator("button:has-text('Add To Cart')").click();
         break;
      }
   } await page.locator("[routerlink*='cart']").click();
   //await page.pause();

   await page.locator("div li").first().waitFor();
   // Check for the product that was actually added to cart
   const productInCart = await page.locator("h3").allTextContents();
   console.log("Products in cart:", productInCart);
   const bool = productInCart.some(p => p.toUpperCase().includes(productName.toUpperCase()));
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
   await page.locator("[placeholder*='Country']").type("ind", { delay: 100 });
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
   await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();

   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent();
   console.log(orderId);
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");


   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();




















   //Zara Coat 4















});








