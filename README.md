# ScriptedQA Playwright + Cucumber

This project automates the public ScriptedQA playground with Playwright, Cucumber, and a Page Object Model. Scenarios cover sign-in, home navigation, product search/filters, cart management, and order confirmation.

## Requirements

- Node.js 22 or newer
- Google Chrome installed and available to Playwright (`npx playwright install chrome`)

Install dependencies with `npm ci`.

## Run tests

```powershell
npm run test:sanity
npm run test:home-shopping
npm run test:regression
npm run test:parallel
npm run test:home-shopping:spec
npm run test:forms-tables:spec
npx playwright test
```

The Cucumber runner uses four workers by default. Change the count with `CUCUMBER_PARALLEL`. Set `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD` to override the public demo defaults. The demo credentials are displayed by the website's sign-in page.

Playwright Test specs are in `tests/`, reuse page objects from `src/pages/`, and run in Google Chrome. The form/table cases are in `tests/test.spec.js`; their HTML report is stored under `reports/playwright-html/`.

Every test command writes `reports/cucumber-report.json`, embeds a screenshot when a scenario fails, and generates the Cucumber HTML report at `reports/html/index.html`. A JavaScript ExtentReports integration compatible with this Cucumber.js runner is not available in the configured npm ecosystem, so the existing HTML reporter is retained rather than mislabeled as an Extent report.

## Project layout

- `features/`: tagged Gherkin test cases
- `src/pages/`: Playwright page objects
- `src/steps/`: Cucumber step definitions
- `fixtures/`: shared Chrome launcher and isolated per-scenario Playwright fixture
- `utils/`: reusable runtime configuration
- `support/hooks.js`: isolated browser context per scenario and failure screenshots
- `.github/agents/`: Copilot planner, generator, and healer profiles
- `.vscode/mcp.json`: Playwright MCP server for browser exploration through Copilot

`@sanity` selects the small smoke suite; `@regression` selects all maintained scenarios. The GitHub Actions workflow runs the regression suite and uploads the HTML/JSON reports.
