const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../src/pages/login.page');
const { FormPage } = require('../src/pages/form.page');
const { WebTablePage } = require('../src/pages/web-table.page');

test.describe('Form page', () => {
  let formPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    formPage = new FormPage(page);

    await loginPage.open();
    await loginPage.signInWithDemoCredentials();
    await formPage.open();
    await formPage.expectLoaded();
  });

  test('shows validation errors when required fields are empty', async () => {
    await formPage.submit();
    await formPage.expectRequiredFieldErrors();
  });

  test('rejects an invalid email address', async () => {
    await formPage.fillInvalidEmailForm();
    await formPage.submit();
    await formPage.expectInvalidEmailError();
  });

  test('submits form values and selected choices', async () => {
    await formPage.fillValidForm();
    await formPage.submit();
    await formPage.expectSubmittedValues();
  });

  test('reset restores the default form values', async () => {
    await formPage.fillValidForm();
    await formPage.reset();
    await formPage.expectResetState();
  });
});

test.describe('Tables page', () => {
  let webTablePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    webTablePage = new WebTablePage(page);

    await loginPage.open();
    await loginPage.signInWithDemoCredentials();
    await webTablePage.open();
    await webTablePage.expectLoaded();
  });

  test('shows all static team member records', async () => {
    await webTablePage.expectStaticTeamRecords();
  });

  test('search filters orders by customer and reports no matches', async () => {
    await webTablePage.searchOrders('TechStart');
    await webTablePage.expectOrderForCustomer('TechStart LLC');
    await webTablePage.searchOrders('no-such-customer-123');
    await webTablePage.expectNoMatchingOrders();
  });

  test('sorts orders by customer name', async () => {
    await webTablePage.sortByCustomer();
    await webTablePage.expectCustomersSortedAscending();
  });

  test('pagination opens the next order page', async () => {
    await webTablePage.goToNextPage();
    await webTablePage.expectSecondPage();
  });

  test('creating an order increases the total order count', async () => {
    const countBefore = await webTablePage.getTotalOrderCount();
    await webTablePage.createOrder();
    await expect(await webTablePage.getTotalOrderCount()).toBe(countBefore + 1);
  });

  test('cancelling an order removes it from the table', async () => {
    const countBefore = await webTablePage.getTotalOrderCount();
    await webTablePage.cancelOrderFor('TechStart LLC');
    await webTablePage.expectOrderAbsent('TechStart LLC');
    await expect(await webTablePage.getTotalOrderCount()).toBe(countBefore - 1);
  });
});
