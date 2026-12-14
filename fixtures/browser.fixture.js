const { chromium } = require('playwright');

async function launchBrowser() {
  return chromium.launch({
    channel: 'chrome',
    headless: true,
  });
}

module.exports = { launchBrowser };
