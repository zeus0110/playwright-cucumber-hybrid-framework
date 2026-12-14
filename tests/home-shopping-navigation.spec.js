const { test } = require('@playwright/test');
const { LoginPage } = require('../src/pages/login.page');
const { HomePage } = require('../src/pages/home.page');
const { ShoppingPage } = require('../src/pages/shopping.page');

test.describe('Home-to-Shopping navigation', () => {
  let homePage;
  let shoppingPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    shoppingPage = new ShoppingPage(page);

    await loginPage.open();
    await loginPage.signInWithDemoCredentials();
    await homePage.expectLoaded();
  });

  test('Shopping tab is visible and points to the shopping page', async () => {
    await homePage.expectShoppingTabVisible();
    await homePage.expectShoppingLinkDestination();
  });

  test('Shopping tab opens the shopping page and product catalog', async () => {
    await homePage.openShopping();
    await shoppingPage.expectCatalogLoaded();
  });

  test('browser back returns from Shopping to Home', async () => {
    await homePage.openShopping();
    await shoppingPage.returnToPreviousPage();
    await homePage.expectLoaded();
  });

  test('browser forward returns from Home to Shopping', async () => {
    await homePage.openShopping();
    await shoppingPage.returnToPreviousPage();
    await shoppingPage.returnToNextPage();
    await shoppingPage.expectCatalogLoaded();
  });
});
