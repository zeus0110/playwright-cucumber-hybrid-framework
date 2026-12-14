const { Given, When, Then } = require('@cucumber/cucumber');

Given('I am viewing my cart', async function () {
  await this.cartPage.open();
});

When('I clear my cart', async function () {
  await this.cartPage.clear();
});

When('I return to shopping from the cart', async function () {
  await this.cartPage.goBackToShopping();
});

When('I place the order', async function () {
  await this.cartPage.placeOrder();
});

Then('the cart shows Mango with quantity one and the correct total', async function () {
  await this.cartPage.expectMangoQuantityAndTotal();
});

Then('the cart is empty', async function () {
  await this.cartPage.expectEmpty();
});

Then('I reach the shopping page from the cart', async function () {
  await this.cartPage.expectShoppingPage();
});

Then('the order confirmation is displayed', async function () {
  await this.cartPage.expectOrderConfirmation();
});
