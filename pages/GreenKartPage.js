const { expect } = require('@playwright/test');

class GreenKartPage {
  constructor(page) {
    this.page = page;
    this.cartIcon = page.locator('a.cart-icon');
    this.checkoutButton = page.locator('text=PROCEED TO CHECKOUT');
  }

  async open() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async verifyTitle() {
    await expect(this.page).toHaveTitle('GreenKart - veg and fruits kart');
  }

  async addVegetableToCart(vegName) {
    const products = this.page.locator('.product');
    const count = await products.count();

    for (let i = 0; i < count; i++) {
      const name = await products.nth(i).locator('.product-name').textContent();
      if (name.trim().includes(vegName)) {
        await products.nth(i).locator('button').click();
        break;
      }
    }
  }

  async openCart() {
    await this.cartIcon.click();
  }

 async verifyVegetableInCart(vegName) {
  const cartItems = this.page.locator('.cart-preview .product-name');
  const count = await cartItems.count();
  let found = false;

  for (let i = 0; i < count; i++) {
    const name = await cartItems.nth(i).textContent();
    if (name.trim() === vegName) {
      found = true;
      break;
    }
  }

  if (!found) {
    throw new Error(`Vegetable "${vegName}" not found in the cart`);
  }
}


  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { GreenKartPage };
