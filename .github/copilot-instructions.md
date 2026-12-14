# ScriptedQA automation project

- Automate `https://www.scriptedqa.com` using Cucumber scenarios and Playwright page objects.
- Keep scenarios independent; each scenario receives a new browser context.
- Prefer accessible roles, labels, and placeholders over CSS classes or positional selectors.
- Use `@sanity` for the fast smoke subset and `@regression` for the full suite.
- Keep behavior assertions strict. Do not heal failures by deleting assertions, broadening expected outcomes, or adding fixed sleeps.
- Run `npm run test:sanity` for smoke checks or `npm run test:regression` for all scenarios. Both generate `reports/html/index.html`.
- Use `BASE_URL`, `TEST_USERNAME`, `TEST_PASSWORD`, and `CUCUMBER_PARALLEL` to override defaults.
- The public demo credentials are displayed on the site's sign-in page; do not treat them as production credentials.
