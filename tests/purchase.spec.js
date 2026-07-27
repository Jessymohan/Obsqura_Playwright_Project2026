import test from '@playwright/test'

const { Login } = require('../pages/LoginPage');
const { Product } = require('../pages/PurchasePage');

const loginTestData = require('../testData/loginData.json');

test.beforeEach(async ({page})=>
{

    await page.goto("https://demoblaze.com/", {
        waitUntil: "domcontentloaded"
    });
})

//test('Login with valid credentials and add product to cart', async({page})=>
//{

//await page.goto("https://demoblaze.com/");

test('Login_Select a product_Add to Cart', async ({ page }) =>  // Test case 7
    
    {
     
const loginPage = new Login(page);
const product = new Product(page);

await loginPage.openLogin();

await loginPage.enterUsername(loginTestData[0].username);
await loginPage.enterPassword(loginTestData[0].password);

await loginPage.clickLogin();

    
  await product.selectProduct();
  page.on('dialog', async dialog => {
    await dialog.accept();

});

    
await product.addtocartButton();
    
    })


test('Login_Select product under Phones_Add to Cart_Purchase', async ({ page }) =>  // Test case 8
     {


const loginPage = new Login(page);
const product = new Product(page);

await loginPage.openLogin();

await loginPage.enterUsername(loginTestData[0].username);
await loginPage.enterPassword(loginTestData[0].password);

await loginPage.clickLogin();

await product.clickPhone();
await product.selectonephone();

page.once('dialog', async dialog => {
    await dialog.accept();
});

await product.addtocartButton();

await product.clickCart();
await product.clickPlaceOrder();

await product.enterName();
await product.enterCountry();
await product.enterCity();
await product.enterCreditcard();
await product.enterMonth();
await product.enterYear();
await product.clickPurchase();
    
})


test('Login_Select product under Monitor_Add to Cart_Purchase', async ({ page }) =>  // Test case 8
     {


const loginPage = new Login(page);
const product = new Product(page);

await loginPage.openLogin();

await loginPage.enterUsername(loginTestData[0].username);
await loginPage.enterPassword(loginTestData[0].password);

await loginPage.clickLogin();

await product.clickMonitor();
await product.selectMonitor();

page.once('dialog', async dialog => {
    await dialog.accept();
});


await product.addtocartButton();

await product.clickCart();
await product.clickPlaceOrder();

await product.enterName();
await product.enterCountry();
await product.enterCity();
await product.enterCreditcard();
await product.enterMonth();
await product.enterYear();
await product.clickPurchase();

})
