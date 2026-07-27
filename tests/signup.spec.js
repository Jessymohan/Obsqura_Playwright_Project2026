import test from '@playwright/test'

const { Signup } = require('../pages/SignupPage');

test('Signup with valid data', async({page})=>
{
    
const signupPage = new Signup(page);

await page.goto("https://demoblaze.com/");
await signupPage.openSignup();

//await page.locator("#signin2").click();

await signupPage.enterUsername("jessysarath123");
await signupPage.enterPassword("12345678910");

await signupPage.clickSignup();
await page.waitForTimeout(2000);


//await page.locator("#sign-username").nth(0).fill("jessysarath123");
//await page.locator("#sign-password").nth(0).fill('12345678910');
//await page.getByRole('button',{name : "Sign up"}).click();

})

test('Signup and close', async({page})=>
{
 
const signupPage = new Signup(page);

await page.goto("https://demoblaze.com/");
await signupPage.openSignup();

await signupPage.enterUsername("jessysarath123");
await signupPage.enterPassword("12345678910");
await signupPage.clickClose();

await page.waitForTimeout(2000);

    

})