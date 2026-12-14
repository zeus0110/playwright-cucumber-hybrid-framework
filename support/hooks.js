const {
  After,
  AfterAll,
  Before,
  BeforeAll,
  Status,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const fs = require('node:fs');
const path = require('node:path');
const { launchBrowser } = require('../fixtures/browser.fixture');
const { createScenarioFixture } = require('../fixtures/scenario.fixture');

let browser;

setDefaultTimeout(30000);

BeforeAll(async function () {
  fs.mkdirSync(path.resolve('reports'), { recursive: true });
  browser = await launchBrowser();
});

Before(async function () {
  Object.assign(this, await createScenarioFixture(browser));
});

After(async function ({ result }) {
  if (result?.status === Status.FAILED && this.page) {
    await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
  }

  if (this.context) {
    await this.context.close();
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});
