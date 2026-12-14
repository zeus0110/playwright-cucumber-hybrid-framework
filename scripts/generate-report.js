const fs = require('node:fs');
const path = require('node:path');

async function generateReport() {
  const jsonDir = path.resolve('reports');
  const jsonFile = path.join(jsonDir, 'cucumber-report.json');

  if (!fs.existsSync(jsonFile)) {
    throw new Error(`Cucumber JSON report not found: ${jsonFile}`);
  }

  const { generate } = await import('multiple-cucumber-html-reporter');
  generate({
    jsonDir,
    reportPath: path.join(jsonDir, 'html'),
    reportName: 'ScriptedQA Playwright Cucumber Report',
    pageTitle: 'ScriptedQA Test Report',
    displayDuration: true,
    metadata: {
      browser: {
        name: 'Google Chrome',
        version: 'stable',
      },
      device: 'CI / Desktop',
      platform: {
        name: process.platform,
        version: process.version,
      },
    },
  });

  console.log(`HTML report generated at ${path.join(jsonDir, 'html', 'index.html')}`);
}

module.exports = generateReport;

if (require.main === module) {
  generateReport().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
