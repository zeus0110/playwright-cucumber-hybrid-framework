const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class WebTablePage extends BasePage {
  constructor(page) {
    super(page);
    this.teamMembersTable = page
      .getByRole('table')
      .filter({ has: page.getByRole('columnheader', { name: 'User', exact: true }) });
    this.ordersTable = page
      .getByRole('table')
      .filter({ has: page.getByRole('columnheader', { name: /Order ID/ }) });
    this.orderSearchInput = page.getByPlaceholder('Search orders, customers, status...');
    this.createOrderButton = page.getByRole('button', { name: '+ Create New Order' });
    this.nextPageButton = page.getByRole('button', { name: 'Next' });
    this.orderCountSummary = page.getByText(/Showing\s+\d+\s+of\s+\d+\s+orders/);
  }

  async open() {
    await super.open('/webTable');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/webTable$/);
    await expect(this.page.getByRole('heading', { name: 'Team Members' })).toBeVisible();
    await expect(this.teamMembersTable).toBeVisible();
    await expect(this.ordersTable).toBeVisible();
  }

  async expectStaticTeamRecords() {
    await expect(this.teamMembersTable.getByRole('row')).toHaveCount(6);
    await expect(this.teamMembersTable.getByRole('row').nth(1)).toContainText('Suyash Sharma');
    await expect(this.teamMembersTable.getByRole('row').nth(5)).toContainText('Sarah Connor');
  }

  async searchOrders(query) {
    await this.orderSearchInput.fill(query);
  }

  async expectOrderForCustomer(customer) {
    const matchingRows = this.ordersTable.getByRole('row').filter({ hasText: customer });
    await expect(matchingRows).toHaveCount(1);
    await expect(matchingRows).toContainText(customer);
  }

  async expectNoMatchingOrders() {
    await expect(this.ordersTable.getByRole('cell', { name: 'No matching orders found.' }))
      .toBeVisible();
  }

  async sortByCustomer() {
    await this.ordersTable.getByRole('columnheader', { name: /Customer/ }).click();
  }

  async expectCustomersSortedAscending() {
    await expect(this.ordersTable.getByRole('row').nth(1)).toContainText('Acme Corp');
  }

  async goToNextPage() {
    await this.nextPageButton.click();
  }

  async expectSecondPage() {
    await expect(this.page.getByText('2 / 2', { exact: true })).toBeVisible();
    await expect(this.ordersTable.getByRole('row').filter({ hasText: 'Apex Systems' }))
      .toBeVisible();
  }

  async getTotalOrderCount() {
    const summary = await this.orderCountSummary.innerText();
    const match = summary.match(/of\s+(\d+)\s+orders/);
    if (!match) {
      throw new Error(`Unexpected order count summary: "${summary}"`);
    }

    return Number(match[1]);
  }

  async createOrder() {
    await this.createOrderButton.click();
  }

  async cancelOrderFor(customer) {
    const orderRow = this.ordersTable.getByRole('row').filter({ hasText: customer });
    await orderRow.getByRole('button', { name: 'Cancel Order' }).click();
  }

  async expectOrderAbsent(customer) {
    await expect(this.ordersTable.getByRole('row').filter({ hasText: customer })).toHaveCount(0);
  }
}

module.exports = { WebTablePage };
