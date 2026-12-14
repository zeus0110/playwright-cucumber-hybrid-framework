const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const generateReport = require('./generate-report');

async function run() {
  const [tagExpression = '@regression', ...additionalArgs] = process.argv.slice(2);
  const reportsDirectory = path.resolve('reports');

  fs.mkdirSync(reportsDirectory, { recursive: true });

  const command = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const result = spawnSync(
    command,
    ['cucumber-js', '--tags', tagExpression, ...additionalArgs],
    { stdio: 'inherit', shell: process.platform === 'win32' },
  );

  if (result.error) {
    throw result.error;
  }

  if (fs.existsSync(path.join(reportsDirectory, 'cucumber-report.json'))) {
    await generateReport();
  }

  process.exitCode = result.status === null ? 1 : result.status;
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
