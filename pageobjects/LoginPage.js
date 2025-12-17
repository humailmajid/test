class LoginPage {

constructor(page)
{
    this.page = page;
    this.signInbutton = page.locator("[value='Login']");
    this.userName = page.locator("#userEmail");
    this.password = page.locator("#userPassword");

}

async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client");
}

async validLogin(username,password)
{
        await this.userName.fill(username);
        await this.password.fill(password);
        // Click login button - wait for it to be visible and enabled
        await this.signInbutton.waitFor({ state: 'visible', timeout: 10000 });
        await this.signInbutton.click();
        // Wait for products to load on dashboard
        await this.page.waitForSelector('.card-body', { timeout: 60000 });

}

}
module.exports = {LoginPage};