const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class FormPage extends BasePage {
  constructor(page) {
    super(page);
    this.fullNameInput = page.getByPlaceholder('John Doe');
    this.emailInput = page.getByPlaceholder('john@example.com');
    this.passwordInput = page.getByPlaceholder('••••••••');
    this.phoneInput = page.getByPlaceholder('9876543210');
    this.websiteInput = page.getByPlaceholder('https://example.com');
    this.ageInput = page.getByPlaceholder('25');
    this.primaryRoleSelect = page.getByRole('combobox');
    this.notificationsCheckbox = page.getByRole('checkbox', { name: 'Enabled' });
    this.submitButton = page.getByRole('button', { name: 'Submit Form' });
    this.resetButton = page.getByRole('button', { name: 'Reset Form' });
    this.submissionSummary = page
      .getByRole('heading', { name: 'Submitted Values (Key-Value Summary)' })
      .locator('..');
  }

  async open() {
    await super.open('/form');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/form$/);
    await expect(this.page.getByRole('heading', { name: 'Form' })).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async submit() {
    await this.submitButton.click();
  }

  async expectRequiredFieldErrors() {
    await expect(this.page.getByText('Full Name is required.', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Email Address is required.', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Password is required.', { exact: true })).toBeVisible();
  }

  async fillInvalidEmailForm() {
    await this.fullNameInput.fill('Taylor Tester');
    await this.emailInput.fill('not-an-email');
    await this.passwordInput.fill('SamplePass123!');
  }

  async expectInvalidEmailError() {
    await expect(this.page.getByText('Please enter a valid email address.', { exact: true }))
      .toBeVisible();
  }

  async fillValidForm() {
    await this.fullNameInput.fill('Taylor Tester');
    await this.emailInput.fill('taylor.tester@example.com');
    await this.passwordInput.fill('SamplePass123!');
    await this.phoneInput.fill('1234567890');
    await this.websiteInput.fill('https://example.com');
    await this.ageInput.fill('30');
    await this.primaryRoleSelect.selectOption({ label: 'QA Engineer' });
    await this.page.getByRole('radio', { name: 'male', exact: true }).check();
    await this.page.getByRole('checkbox', { name: 'coding', exact: true }).check();
  }

  async expectSubmittedValues() {
    await expect(
      this.page.getByRole('heading', { name: 'Submitted Values (Key-Value Summary)' }),
    ).toBeVisible();
    await expect(this.submissionSummary.getByText('Taylor Tester', { exact: true })).toBeVisible();
    await expect(
      this.submissionSummary.getByText('taylor.tester@example.com', { exact: true }),
    ).toBeVisible();
    await expect(this.submissionSummary.getByText('1234567890', { exact: true })).toBeVisible();
    await expect(this.submissionSummary.getByText('qa', { exact: true })).toBeVisible();
    await expect(this.submissionSummary.getByText('male', { exact: true })).toBeVisible();
    await expect(this.submissionSummary.getByText('coding', { exact: true })).toBeVisible();
  }

  async reset() {
    await this.resetButton.click();
  }

  async expectResetState() {
    await expect(this.fullNameInput).toHaveValue('');
    await expect(this.emailInput).toHaveValue('');
    await expect(this.passwordInput).toHaveValue('');
    await expect(this.primaryRoleSelect.locator('option:checked')).toHaveText('Developer');
    await expect(this.page.getByRole('radio', { name: 'male', exact: true })).not.toBeChecked();
    await expect(this.page.getByRole('checkbox', { name: 'coding', exact: true })).not.toBeChecked();
    await expect(this.notificationsCheckbox).toBeChecked();
  }
}

module.exports = { FormPage };
