class Signup
{
constructor(page)
{
    this.page = page;
    this.signupLink = page.locator("#signin2");
    this.username = page.locator("#sign-username");
    this.password = page.locator("#sign-password");
    this.signup = page.getByRole('button',{name : "Sign up"});
    
this.signupModal = page.getByRole('dialog', { name: 'Sign up' });

this.close = this.signupModal.locator(
    '[data-dismiss="modal"].btn.btn-secondary');

}

async openSignup()
{
    await this.signupLink.click();
}

async enterUsername(username)
{
    await this.username.fill(username);
}

async enterPassword(password)
{
    await this.password.fill(password);

}

async clickSignup()
{
    await this.signup.click();
}

async clickClose()
{
    await this.close.click();
}

}

module.exports = { Signup };