const { Given, When, Then } = require('@cucumber/cucumber');
const { GreenKartPage } = require('../../pages/GreenKartPage');

Given('I open the GreenKart website', async function () {
  this.greenKartPage = new GreenKartPage(this.page);
  await this.greenKartPage.open();
});

Given('I see the homepage with the correct title', async function () {
  await this.greenKartPage.verifyTitle();
});

When(
  'I add the following vegetables to the cart:',
  { timeout: 30000 }, 
  async function (dataTable) {
    const vegetables = dataTable.raw().slice(1);
    for (const [vegName] of vegetables) {
      await this.greenKartPage.addVegetableToCart(vegName);
    }
  }
);

When('I open the cart', async function () {
  await this.greenKartPage.openCart();
});

Then('I should see the following vegetables in the cart:', async function (dataTable) {
  const vegetables = dataTable.raw().slice(1);
  for (const [vegName] of vegetables) {
    await this.greenKartPage.verifyVegetableInCart(vegName);
  }
});

When('I proceed to checkout', async function () {
  await this.greenKartPage.proceedToCheckout();
});
