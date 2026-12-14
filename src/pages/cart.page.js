const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.clearCartButton = page.getByRole('button', { name: 'Clear Cart' });
    this.backToShoppingButton = page.getByRole('button', { name: 'Back to Shopping' });
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.emptyCartMessage = page.getByText('Your cart is empty.');
    this.grandTotalLabel = page.getByText('Grand Total', { exact: true });
    this.orderConfirmation = page.getByRole('heading', {
      name: 'Order Placed Successfully!',
    });
  }

  async open() {
    await super.open('/cart');
  }

  async clear() {
    await this.clearCartButton.click();
  }

  async goBackToShopping() {
    await this.backToShoppingButton.click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async expectMangoQuantityAndTotal() {
    await expect(this.page.getByText('Mango', { exact: true })).toBeVisible();
    await expect(this.page.getByText('x1', { exact: true })).toBeVisible();
    await expect(this.page.getByText('$1.00', { exact: true })).toHaveCount(2);
    await expect(this.grandTotalLabel.locator('..')).toContainText('$1.00');
  }

  async expectEmpty() {
    await expect(this.emptyCartMessage).toBeVisible();
  }

  async expectShoppingPage() {
    await expect(this.page).toHaveURL(/\/shopping$/);
    await expect(this.page.getByRole('heading', { name: 'Products' })).toBeVisible();
  }

  async expectOrderConfirmation() {
    await expect(this.orderConfirmation).toBeVisible();
    await expect(this.page.getByText('Thank you for your purchase.')).toBeVisible();
  }
}

module.exports = { CartPage };
