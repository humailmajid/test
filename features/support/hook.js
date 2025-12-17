const { POManager } = require('../../pageobjects/POManager.js');
const playwright = require('playwright');
const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
Before(async function () {
    this.browser = await playwright.chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    this.poManager = new POManager(this.page);
});

After(async function () {
    console.log("After hook - closing browser");
    await this.browser.close();

});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshots1.png' });
    }
});