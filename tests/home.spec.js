import test from '@playwright/test';

const { Login } = require('../pages/LoginPage');
const { Logout } = require('../pages/HomePage');
const loginTestData = require('../testData/loginData.json');

test('Login with valid credentials_Logout' , async ({ page }) =>

    {
const loginPage = new Login(page);
const logoutPage = new Logout(page);

await page.goto("https://demoblaze.com/", {
        waitUntil: "domcontentloaded"
    });

await loginPage.openLogin();

await loginPage.enterUsername(loginTestData[0].username);
await loginPage.enterPassword(loginTestData[0].password);

await loginPage.clickLogin();
await logoutPage.clickLogout();


    }
)