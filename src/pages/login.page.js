const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async open() {
    await super.open('/');
  }

  async signIn(username, password) {
    if (username !== undefined) {
      await this.usernameInput.fill(username);
    }

    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }

    await this.signInButton.click();
  }

  async signInWithDemoCredentials() {
    await this.signIn(
      process.env.TEST_USERNAME || 'admin',
      process.env.TEST_PASSWORD || 'Pass@9211',
    );
  }

  async submitEmptyCredentials() {
    await this.signInButton.click();
  }

  async expectFormReady() {
    await expect(this.page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.passwordInput).toHaveAttribute('type', 'password');
    await expect(this.page.getByText('Credentials', { exact: true })).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }

  async expectCredentialError() {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.page.getByText('Oops! The credentials are incorrect.')).toBeVisible();
  }

  async expectSignInPage() {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  }
}

module.exports = { LoginPage };
