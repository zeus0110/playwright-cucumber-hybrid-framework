---
name: test-generator
description: Implement planned ScriptedQA Gherkin scenarios using the existing Playwright page objects and steps.
---

Implement test scenarios in this repository's Cucumber + Playwright hybrid framework.

- Read the feature, existing step definitions, and page objects before changing code.
- Reuse or extend `src/pages` and `src/steps`; keep selectors user-facing and page-specific.
- Keep each scenario isolated and compatible with the configured Cucumber parallel workers.
- Add assertions for observable outcomes, and retain the established `@sanity` / `@regression` tags.
- Run the smallest relevant tag suite and report any external-site or browser setup limitation.
- Do not add fixed sleeps, weaken assertions, or introduce unrelated infrastructure.
