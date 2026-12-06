# Dwij AI QA Automation Assignment

This repository implements both parts of the assignment using Playwright Test
and TypeScript.

## Part 1: UI automation

### Install and run

1. `npm install`
2. `npx playwright install chromium`
3. `npm test`

Use Node.js 20 or newer. If you select another browser with `BROWSER`, install
that browser too (for example, `npx playwright install firefox`).

Set `BASE_URL` to target another compatible deployment, or set `BROWSER` to
`chromium`, `firefox`, or `webkit`. The defaults are the public SauceDemo site
and Chromium. For example, in PowerShell:

```powershell
$env:BASE_URL = "https://www.saucedemo.com"
$env:BROWSER = "chromium"
npm test
```

To run one scenario file, use `npx playwright test tests/login.spec.ts` (replace
the file path with another file under `tests/`).

### Structure

- `src/data/` contains the data-driven login cases and Part 2 CSV fixtures.
- `src/compare-records.ts` contains the record comparison logic.
- `src/csv-loader.ts` loads CSV files as records.
- `src/fixtures.ts` centralizes the authenticated-user setup.
- `src/pages/` contains the screen-specific interactions and locators.
- `auth.setup.ts` captures the standard-user state once for authenticated tests.
- `tests/` contains the independently runnable UI and data-comparison tests.
- `playwright.config.ts` centralizes browser, base URL, timeouts, and failure
  artifacts.

The code separates test scenarios, reusable page interactions, data loading,
and comparison logic so each concern can be changed independently.

### Locator and wait strategy

The tests use SauceDemo's `data-test` attributes for fields and product data,
accessible roles for buttons, and exact text for page titles. These selectors
are less tied to visual styling than CSS classes or element positions. Playwright's
auto-waiting and web-first assertions wait for observable page conditions;
there are no fixed sleeps. Screenshots and traces are retained on test failure.
An authentication setup logs in once per run and saves the browser state under
`.auth/`. Checkout and sorting restore that state using the `authenticatedPage`
fixture. Login and performance-user tests use clean browser state. Each test
still gets an isolated browser context. Checkout parses displayed amounts with
`Number.parseFloat` and compares totals to two decimal places.

### Assumptions

- The public practice site's shared password is `secret_sauce`.
- The invalid-password case uses `standard_user` with a deliberately incorrect
  password.
- Checkout uses the first two products currently displayed, so the expected
  amount is read from the UI rather than hard-coded.
- The checkout tax is expected to be 8% of the item total, rounded to the
  nearest cent.
- The default browser is Chromium; browser and base URL can be overridden with
  environment variables.

## Part 2: CSV data comparison

After installing dependencies, run the Part 2 tests with:

```text
npx playwright test tests/data-comparison.spec.ts
```

The comparison function returns data and does not print. For the included sample
CSV files, its result is:

```json
{
  "missing": ["P1004"],
  "unexpected": ["P1006"],
  "mismatched": [
    {
      "key": "P1003",
      "field": "premium",
      "expected": "980.00",
      "actual": "890.00"
    },
    {
      "key": "P1005",
      "field": "status",
      "expected": "Active",
      "actual": "Cancelled"
    }
  ]
}
```

`P1004` is missing from the actual data, and `P1006` appears only in the actual
data. `P1003` has a different premium, and `P1005` has a different status.
`P1001` and `P1002` are not reported because case differences in text and
format differences in numerically equivalent premiums are ignored.

## What I would improve with more time

- **CI pipeline:** Run the suite on every push with GitHub Actions, upload the HTML report, screenshots and traces as artifacts, and run it on Chromium, Firefox and WebKit.
- **Reporting:** Add the Playwright HTML reporter (or Allure) so failures are easier to read than the console `list` output.
- **Sorting coverage:** Also cover price high to low and name A–Z / Z–A, using the same read-from-page approach.
- **Money handling:** Parse amounts into integer cents instead of floating-point numbers, so total comparisons can't be affected by rounding.

## AI assistance

I used **GitHub Copilot in VS Code** for:

- Scaffolding the initial TypeScript and Playwright project structure.
- Drafting first versions of the page objects, the specs and the Part 2 comparison logic.

What I did myself:

- Reviewed every file and ran the full suite several times, including the slow-user test on its own, to check it passes reliably.
- Checked that the tests actually fail when the behaviour is wrong, rather than only passing.
- Edited the generated code for naming and structure, and wrote the assumptions and decisions in this README.

I can walk through any part of the code and modify it live.
