const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class ShoppingPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByPlaceholder('Search products...');
    this.filters = page.getByRole('combobox');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to Cart' });
    this.checkoutButton = page.getByRole('button', { name: /Checkout Items:/ });
  }

  async open() {
    await super.open('/shopping');
  }

  async searchFor(productName) {
    await this.searchInput.fill(productName);
  }

  async selectCategory(category) {
    await this.filters.nth(0).selectOption({ label: category });
  }

  async selectPriceRange(priceRange) {
    await this.filters.nth(1).selectOption({ label: priceRange });
  }

  async addFirstResultToCart() {
    await this.addToCartButtons.first().click();
  }

  async openCart() {
    await this.checkoutButton.click();
  }

  async returnToPreviousPage() {
    await this.goBack();
  }

  async returnToNextPage() {
    await this.goForward();
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/shopping$/);
    await expect(this.page.getByRole('heading', { name: 'Products' })).toBeVisible();
  }

  async expectCatalogHasProducts() {
    await expect(this.addToCartButtons.first()).toBeVisible();
    await expect(this.page.getByText('Laptop', { exact: true })).toBeVisible();
  }

  async expectCatalogLoaded() {
    await this.expectLoaded();
    await this.expectCatalogHasProducts();
  }

  async expectCategoryResults(category) {
    const expectedCounts = new Map([['Fruits', 3]]);
    if (!expectedCounts.has(category)) {
      throw new Error(`No expected product count is defined for category "${category}"`);
    }

    await expect(this.addToCartButtons).toHaveCount(expectedCounts.get(category));
    await expect(this.page.getByText('Mango', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Laptop', { exact: true })).toHaveCount(0);
  }

  async expectSearchResults(count, productName) {
    await expect(this.addToCartButtons).toHaveCount(count);
    await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
  }

  async expectNoProductsFound() {
    await expect(this.addToCartButtons).toHaveCount(0);
  }

  async expectCartCount(count) {
    await expect(this.checkoutButton).toContainText(String(count));
  }
}

module.exports = { ShoppingPage };
