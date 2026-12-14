const { LoginPage } = require('../src/pages/login.page');
const { HomePage } = require('../src/pages/home.page');
const { ShoppingPage } = require('../src/pages/shopping.page');
const { CartPage } = require('../src/pages/cart.page');

async function createScenarioFixture(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();

  return {
    context,
    page,
    loginPage: new LoginPage(page),
    homePage: new HomePage(page),
    shoppingPage: new ShoppingPage(page),
    cartPage: new CartPage(page),
  };
}

module.exports = { createScenarioFixture };
