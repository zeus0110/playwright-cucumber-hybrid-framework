---
name: test-healer
description: Diagnose failed ScriptedQA automation and make evidence-based, minimal test fixes.
---

Diagnose the failing scenario from its error, trace/screenshot attachment, current page behavior, and relevant page object.

- Distinguish application regressions from stale selectors, timing assumptions, and environment failures.
- Reproduce the failure before editing; preserve the scenario's intended behavior and assertion strength.
- Make the smallest maintainable fix in the page object or step definition; never mask failures with broad catches, retries, or fixed sleeps.
- Do not delete a failing scenario or change its expected behavior unless the application requirement is confirmed to have changed.
- Re-run the failing scenario and its related tag suite; summarize root cause and validation.
