class Product
{
constructor(page)
{
    this.page = page;
    this.productone = page.getByRole('link', {name : "Iphone 6 32gb"});
    this.addtocart = page.getByRole('link', {name : "Add to cart"});
    this.phone = page.getByRole('link', {name : "Phones"});
    this.selectphone = page.getByRole('link', {name : "Samsung galaxy s7"});

    this.cart = page.getByRole('link',{name : "Cart", exact: true});
    this.placeorder = page.locator(".btn.btn-success");

    this.placeOrderModal = page.getByRole("dialog", {name: "Place order"});

    this.name = this.placeOrderModal.getByLabel("Name:");
    this.country = this.placeOrderModal.getByLabel("Country:");
    this.city = this.placeOrderModal.getByLabel("City:");
    this.creditcard = this.placeOrderModal.getByLabel("Credit card:");
    this.month = this.placeOrderModal.getByLabel("Month:");
    this.year = this.placeOrderModal.getByLabel("Year:");

    this.purchase = this.placeOrderModal.getByRole("button", {name: "Purchase"});

    this.monitor = page.getByRole('link', {name : "Monitors"});
    this.selectonemonitor = page.getByRole('link', { name :"Apple monitor 24"});
    //this.addtocart = page.getByRole('link', { name : "Add to cart"});



}

async selectProduct()
{
    await this.productone.click();
}

async addtocartButton()
{
    await this.addtocart.click();
}

async clickPhone()
{
    await this.phone.click();
}

async selectonephone()
{
    await this.selectphone.click();
}

async clickCart()
{
    await this.cart.click();
}

async clickPlaceOrder()
{
    await this.placeorder.click();

}

async enterName()
{
await this.name.fill("Jessy")
}

async enterCountry()
{
await this.country.fill("India")
}

async enterCity()
{
await this.city.fill("Kannur")
}

async enterCreditcard()
{
await this.creditcard.fill("2365678890")
}

async enterMonth()
{
await this.month.fill("Auguest")
}

async enterYear()
{
await this.year.fill("2027")
}

async clickPurchase()
{
await this.purchase.click()
}

async clickMonitor()
{
await this.monitor.click()
}

async selectMonitor()
{
await  this.selectonemonitor.click()
}




}

module.exports = { Product };