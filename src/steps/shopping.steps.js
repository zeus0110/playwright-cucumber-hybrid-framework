const { Given, When, Then } = require('@cucumber/cucumber');

Given('I am on the shopping page', async function () {
  await this.shoppingPage.open();
});

Given('I have added Mango to my cart', async function () {
  await this.shoppingPage.open();
  await this.shoppingPage.searchFor('Mango');
  await this.shoppingPage.addFirstResultToCart();
  await this.shoppingPage.openCart();
});

When('I open Shopping from the home page', async function () {
  await this.homePage.openShopping();
});

When('I go back in browser history', async function () {
  await this.shoppingPage.returnToPreviousPage();
});

When('I go forward in browser history', async function () {
  await this.shoppingPage.returnToNextPage();
});

When('I filter the product list by category {string}', async function (category) {
  await this.shoppingPage.selectCategory(category);
});

When('I search products for {string}', async function (productName) {
  await this.shoppingPage.searchFor(productName);
});

When('I select the price range {string}', async function (priceRange) {
  await this.shoppingPage.selectPriceRange(priceRange);
});

When('I add Mango to the cart', async function () {
  await this.shoppingPage.searchFor('Mango');
  await this.shoppingPage.addFirstResultToCart();
});

Then('the home page shows a Shopping tab', async function () {
  await this.homePage.expectShoppingTabVisible();
});

Then('the Shopping tab points to the shopping page', async function () {
  await this.homePage.expectShoppingLinkDestination();
});

Then('I reach the shopping page', async function () {
  await this.shoppingPage.expectLoaded();
});

Then('the shopping page shows its product catalog', async function () {
  await this.shoppingPage.expectCatalogLoaded();
});

Then('I return to the home page', async function () {
  await this.homePage.expectLoaded();
});

Then('the product catalog shows products with Add to Cart actions', async function () {
  await this.shoppingPage.expectCatalogHasProducts();
});

Then('only products in the {string} category are listed', async function (category) {
  await this.shoppingPage.expectCategoryResults(category);
});

Then('the product list shows {int} result named {string}', async function (count, productName) {
  await this.shoppingPage.expectSearchResults(count, productName);
});

Then('the product list has no results', async function () {
  await this.shoppingPage.expectNoProductsFound();
});

Then('the cart count is {int}', async function (count) {
  await this.shoppingPage.expectCartCount(count);
});
