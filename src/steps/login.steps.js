const { Given, When, Then } = require('@cucumber/cucumber');

Given('I open the sign-in page', async function () {
  await this.loginPage.open();
});

Given('I am signed in', async function () {
  await this.loginPage.open();
  await this.loginPage.signInWithDemoCredentials();
  await this.homePage.expectLoaded();
});

When('I submit the sign-in form without credentials', async function () {
  await this.loginPage.submitEmptyCredentials();
});

When('I sign in with invalid credentials', async function () {
  await this.loginPage.signIn('invalid-user', 'invalid-password');
});

When('I sign in with the displayed demo credentials', async function () {
  await this.loginPage.signInWithDemoCredentials();
});

Then('the sign-in page shows the expected fields and credential hint', async function () {
  await this.loginPage.expectFormReady();
});

Then('I remain on the sign-in page and see a credential error', async function () {
  await this.loginPage.expectCredentialError();
});

Then('I reach the home page', async function () {
  await this.homePage.expectLoaded();
});

When('I sign out', async function () {
  await this.homePage.signOut();
});

Then('I return to the sign-in page', async function () {
  await this.loginPage.expectSignInPage();
});
