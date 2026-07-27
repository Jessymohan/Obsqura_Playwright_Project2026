import test from '@playwright/test'

const { Login } = require('../pages/LoginPage');
const loginTestData = require('../testData/loginData.json');

test.beforeEach(async ({page})=>
{

    await page.goto("https://demoblaze.com/", {
        waitUntil: "domcontentloaded"
    });
})


for (const data of loginTestData) 
{

test(data.testName, async ({ page }) =>

    {
const loginPage = new Login(page);
await loginPage.openLogin();
await loginPage.enterUsername(data.username);
await loginPage.enterPassword(data.password);
await loginPage.clickLogin();

})

}

console.log(loginTestData);
