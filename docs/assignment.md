# Dwij AI: QA Automation Engineer Practical Assignment

> This file is a Markdown conversion of the assignment brief (Assignment.pdf) plus the covering email. It is the **task specification**, not the candidate's solution README. When using it with an AI assistant, treat every "must", "not allowed" and "do not" as a hard requirement.

## Context (from the covering email)

- Candidate: Nisarg
- Role: QA Automation Engineer, Dwij AI
- Stage: Practical Assignment Round (after the interview)
- Expected time: 2 to 3 hours
- Deadline: 3 days from receiving the email (ask for an extension if needed)
- Tech stack: Python or TypeScript, with Playwright (preferred) or Selenium
- Submission: a public GitHub repository, link sent by reply to the email
- AI tools are allowed, but must be mentioned in the README
- Next step: a 30-minute follow-up session where the candidate walks through the code, runs the tests and makes a couple of small changes live

---

## Overview

This assignment shows how you write test automation in code: how you structure a small project, choose locators, handle timing, check results, and explain your decisions. Clear, working, well-organised code matters more than the number of tests.

**Using AI tools and documentation.** You may use official documentation, search, and AI assistants. If you use an AI assistant, say so in your README and tell them what you used it for. After you submit, there is a 30-minute session in which you walk through your code and make one or two small changes live, so only submit code you understand and can modify.

If something is unclear, make a reasonable assumption, write it in the README, and continue.

### Quick facts

| Item | Detail |
|---|---|
| Expected effort | 2 to 3 hours |
| Deadline | 3 days from receipt; tell them if you need longer |
| Language | Python or TypeScript |
| UI tool | Playwright preferred; Selenium WebDriver accepted |
| Test runner | pytest (Python) or Playwright Test (TypeScript) |
| Not allowed | Low-code, no-code or record-and-playback tools; the tests must be code you wrote |
| Submission | A public GitHub repository link, sent by reply to the email |

---

## Part 1: UI automation (65%)

**Application under test:** https://www.saucedemo.com (a public practice store). The user names and the shared password are shown on its login page.

Automate the four scenarios below.

### Scenario 1: Login, data-driven

One test, run with at least three users:

- `standard_user` reaches the product list.
- `locked_out_user` sees the locked-out error message.
- A wrong password sees the invalid-credentials message.

The user data must come from a data source (parameters, a fixture or a file), **not** from three copied tests.

### Scenario 2: Sorting is correct

- Sort the products by price, low to high.
- Read the prices from the page and assert in code that the list is in ascending order.
- Do **not** hard-code the expected prices.

### Scenario 3: Checkout totals

1. Add any two products to the cart.
2. Confirm the cart badge shows `2`.
3. Complete checkout with any name and postcode.
4. On the overview page, assert that the **item total equals the sum of the two prices you added**.
5. Also assert that the **final total equals item total plus the tax shown**.

### Scenario 4: Slow user

- Log in as `performance_glitch_user` and confirm the product list loads.
- The test must pass reliably **without any fixed sleep**.

### Engineering requirements

- Page Objects or an equivalent structure, so a change to a screen means a change in one place.
- No fixed sleeps (`time.sleep`, `waitForTimeout`) anywhere. Use waits tied to a condition.
- Base URL and browser are read from configuration or an environment variable, not written inside tests.
- Each test can run alone and in any order.
- A failing test produces a clear message and a screenshot.
- Locators are chosen for stability; explain your choice in a sentence in the README.

---

## Part 2: Coding task, data comparison (35%)

No browser in this part. It measures plain programming.

Write a function `compare_records(expected, actual, key)` that takes two lists of records (rows) and the name of the key column, and returns three things:

| Output | Meaning |
|---|---|
| `missing` | Keys present in `expected` but not in `actual` |
| `unexpected` | Keys present in `actual` but not in `expected` |
| `mismatched` | For keys present in both, each field whose value differs, with the expected and actual value |

### Rules

- Row order must not matter.
- Text comparison ignores leading and trailing spaces and letter case.
- Numeric values are compared as numbers, so `1500` and `1500.00` are equal.
- A duplicate key in either input raises a clear error naming the key.
- The function must not print; it returns data. A separate small function may format the result as a readable report.

### Data files

Create two CSV files in the repository from the sample data below, and a loader that reads them.

**expected.csv**

```csv
policy_id,holder,premium,status
P1001,Asha Mehta,1500.00,Active
P1002,Ravi Kumar,2200.50,Active
P1003,Neha Shah,980.00,Lapsed
P1004,Imran Sheikh,3100.00,Active
P1005,Divya Rao,1250.75,Active
```

**actual.csv**

```csv
policy_id,holder,premium,status
P1002,ravi kumar,2200.5,Active
P1001,Asha Mehta,1500,active
P1003,Neha Shah,890.00,Lapsed
P1005,Divya Rao,1250.75,Cancelled
P1006,Karan Joshi,400.00,Active
```

Run your function on the sample data and include the output in the README, with a short explanation of why each reported row is, or is not, a difference.

---

## What to submit

A public GitHub repository containing:

- The code for Parts 1 and 2, in a sensible folder structure.
- A `README.md` with:
  - How to install and run each part in three commands or fewer.
  - Your folder structure and why.
  - Your locator and wait strategy.
  - The expected result for the Part 2 sample data.
  - Assumptions you made.
  - What you would improve with more time.
  - Which AI tools you used, if any, and for what.
- A commit history that shows the work in steps, not one final commit.
- No passwords, tokens or personal data other than the public practice credentials.

---

## How they evaluate

A smaller submission that is clean and fully working scores higher than a larger one that is fragile. If you run out of time, finish fewer scenarios well and list what is missing.

| Area | Weight | What they look for |
|---|---|---|
| Correctness | 30% | Tests pass, and they fail when the behaviour is wrong; assertions check real outcomes |
| Code quality and structure | 25% | Readable names, small functions, no duplication, Page Objects or equivalent, configuration separated from tests |
| Reliability | 15% | No fixed sleeps, independent tests, stable locators, the slow-user test passes repeatedly |
| Programming ability (Part 2) | 15% | Correct handling of the rules and edge cases; clear, readable logic |
| Documentation | 10% | A README someone else can follow to a passing run on their own machine |
| Judgement | 5% | Sensible assumptions, honest notes on limits and next steps |

## The follow-up session

Within a few days of submission, a 30-minute session is scheduled. You will:

1. Share your screen and run the tests.
2. Walk through one test from top to bottom.
3. Make one or two small changes live, for example adding a scenario or changing how a value is checked.

This is a conversation about your code; there are no trick questions.
