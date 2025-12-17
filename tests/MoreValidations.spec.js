const { test, expect } = require('@playwright/test')

test.describe.configure({ mode: 'parallel' })
test("Popup validations", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // await page.goto("http://google.com");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    // await page.pause();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");
    // Find the "Lifetime Access" heading and click it or navigate to it
    const lifetimeHeading = framesPage.locator("h3:has-text('Lifetime Access')");
    await lifetimeHeading.waitFor({ state: 'visible', timeout: 15000 });
    await lifetimeHeading.scrollIntoViewIfNeeded();
    await lifetimeHeading.click();
    console.log("Successfully clicked Lifetime Access heading");
})

test("Screenshot & Visual comparision", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({ path: 'partialScreenshot.png' });
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: 'screenshot.png' });
    await expect(page.locator("#displayed-text")).toBeHidden();
});
//screenshot -store -> screenshot -> 
test('visual', async ({ page }) => {
    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png', { maxDiffPixels: 100 });

})



