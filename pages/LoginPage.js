const { expect } = require("@playwright/test");

class Login
{

    constructor(page)
    {
        this.page = page;
        this.loginLink = page.getByRole('link', { name:"Log in"});
        this.username = page.locator("#loginusername");
        this.password = page.locator("#loginpassword");
         
        this.login = page
            .locator("#logInModal")
            .getByRole("button", { name: "Log in" });

        this.close = page.locator(".btn.btn-secondary").first();
    }

    async openLogin()
    {
        await this.loginLink.waitFor({ state: "visible" });
        await this.loginLink.scrollIntoViewIfNeeded();
        await this.loginLink.click();
    }

    async enterUsername(username)
        {
            await this.username.fill(username)
        }
    
        async enterPassword(password)
        {
            await this.password.fill(password);
        }

        async clickLogin()
        {
            await this.login.click();
            await expect(this.page.locator("#logInModal")).toBeHidden({ timeout: 10000 });

        
        }
}

module.exports = {Login};