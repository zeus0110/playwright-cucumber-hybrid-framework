# Home-to-Shopping Navigation Test Plan

## Scope

Verify that an authenticated user can discover Shopping from the home page, navigate to the product catalog, and use browser history to move between the home and shopping pages.

## Preconditions

- The ScriptedQA site is available at `BASE_URL` (defaults to `https://www.scriptedqa.com`).
- The public demo account displayed on the sign-in page is available through `TEST_USERNAME` and `TEST_PASSWORD`, or the default demo credentials.
- Each test starts in a fresh browser context and signs in independently.

## Test cases

| ID | Scenario | Steps | Expected result | Tags |
|---|---|---|---|---|
| HSN-01 | Shopping tab is visible and points to the shopping page | Sign in; inspect the Shopping link on Home | Link is visible and its destination is `/shopping` | `@sanity`, `@regression` |
| HSN-02 | Shopping tab opens the shopping page and product catalog | Sign in; click Shopping | URL is `/shopping`; Products heading and product catalog are visible | `@sanity`, `@regression` |
| HSN-03 | Browser back returns from Shopping to Home | Sign in; open Shopping; go back | Home URL and welcome heading are visible | `@regression` |
| HSN-04 | Browser forward returns from Home to Shopping | Sign in; open Shopping; go back; go forward | Shopping URL, Products heading, and product catalog are visible | `@regression` |

## Run

Run only these cases with `npm run test:home-shopping`. The command launches Google Chrome and writes JSON and HTML reports under `reports/`.
