const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.shoppingLink = page.getByRole('link', { name: 'Shopping' });
    this.welcomeHeading = page.getByRole('heading', {
      name: /Welcome back, Automation Engineer/,
    });
  }

  async open() {
    await super.open('/home');
  }

  async openShopping() {
    await this.shoppingLink.click();
  }

  async signOut() {
    await this.page.getByRole('button', { name: 'Sign Out' }).click();
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/home$/);
    await expect(this.welcomeHeading).toBeVisible();
  }

  async expectShoppingTabVisible() {
    await expect(this.shoppingLink).toBeVisible();
  }

  async expectShoppingLinkDestination() {
    await expect(this.shoppingLink).toHaveAttribute('href', '/shopping');
  }
}

module.exports = { HomePage };
