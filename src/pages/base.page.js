const { getBaseUrl } = require('../../utils/runtime-config');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async open(path = '/') {
    await this.page.goto(`${getBaseUrl()}${path}`);
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }
}

module.exports = { BasePage };
