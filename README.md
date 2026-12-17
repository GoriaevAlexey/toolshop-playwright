# Toolshop — Playwright + TypeScript Test Automation

![Playwright Tests](https://github.com/GoriaevAlexey/toolshop-playwright/actions/workflows/playwright.yml/badge.svg)

UI, API and hybrid automated tests for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com), a realistic e-commerce demo app.

## What this project demonstrates

- **Page Object Model** — locators and actions live in `pages/`, tests read like scenarios
- **API testing** with Playwright `request` — auth, status codes, response schema checks
- **Hybrid tests** — log in through the API and inject the JWT into the browser, skipping slow UI login
- **Custom fixtures** — page objects and API clients injected into tests (`fixtures/index.ts`)
- **Stable locators** via `data-test` attributes (`testIdAttribute` in config)
- **No hard waits** — web-first assertions and `expect.poll` for async UI updates
- **Cross-browser** — Chromium, Firefox, WebKit
- **CI** — GitHub Actions on every push/PR: type check + API suite, HTML report uploaded as an artifact

## Project structure

```
├── .github/workflows/playwright.yml   # CI pipeline
├── api/                               # API clients (AuthApi, ProductsApi)
├── config/env.ts                      # base URLs, overridable via env vars
├── fixtures/index.ts                  # custom Playwright fixtures
├── pages/                             # Page Objects (Login, Home, Product, Cart, Header)
├── test-data/users.ts                 # test accounts
├── tests/
│   ├── api/                           # pure API tests (no browser)
│   ├── hybrid/                        # API setup -> UI verification
│   └── ui/                            # end-to-end UI tests
└── playwright.config.ts
```

## Test coverage

| Area | Type | Scenarios |
|---|---|---|
| Login | UI | valid login, wrong password, empty-field validation |
| Catalog | UI | search, no results, sort by price |
| Cart | UI | add with quantity, badge count, line total math |
| Auth | API | login 200 + JWT schema, 401 invalid creds, /users/me with/without token |
| Products | API | list schema, 404 for unknown id, list ↔ detail consistency |
| Session | Hybrid | API login → authenticated UI without the login form |

## How to run

```bash
npm install
npx playwright install

npm test                 # everything
npm run test:api         # API only (fast)
npm run test:chromium    # UI in Chromium only
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

Run against a local copy of the app (Docker):

```bash
BASE_URL=http://localhost:4200 API_URL=http://localhost:8091 npm test
```
## CI and bot protection

The public demo site sits behind Cloudflare bot verification. Browser sessions from GitHub-hosted runners (datacenter IPs) get a "Verify you are human" challenge, so UI tests that pass locally fail in CI. Bypassing bot protection is not an option, so:

- **CI** runs the type check and the **API suite** (the API is not challenged) on every push
- **UI and hybrid tests** run locally: `npm run test:chromium`
- Next step: run the app in Docker inside CI (the Toolshop project ships Docker images) and point `BASE_URL` / `API_URL` at it

## Design decisions

- **Why API login in fixtures?** UI login is already covered by `login.spec.ts`; repeating it in every test adds time and flakiness.
- **Why `expect.poll` for sorting?** The list re-renders asynchronously after the sort request; polling the condition avoids fixed sleeps.
- **Why retries only in CI?** Locally a failure should be visible immediately; in CI, retries absorb network noise of a public demo site, and traces are recorded on retry for debugging.
