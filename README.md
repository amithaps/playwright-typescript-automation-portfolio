# Playwright + TypeScript Test Portfolio

This repository is a hands-on collection of Playwright Test exercises and framework examples. I use it to demonstrate my knowledge of UI and API automation, page objects, custom fixtures, authentication, parallel workers, and test data cleanup. It is **not a complete test solution** for Toolshop or the other sites used in the exercises.

## Playwright concepts

Each linked spec demonstrates the following features in active tests. Commented-out examples are excluded.

| # | Spec | Playwright concepts demonstrated |
| --- | --- | --- |
| 1 | [Roles](tests/playwright-concepts/1-getByRole.spec.ts) | `getByRole` for headings, lists, items, buttons, and links; scoped locators; `all()`; visibility and URL assertions. |
| 2 | [Text](tests/playwright-concepts/2-getByText.spec.ts) | `getByText`; `first()`; visible and hidden assertions; `textContent()`; input validation. |
| 3 | [Labels](tests/playwright-concepts/3-getByLabel.spec.ts) | `getByLabel` and form `fill()`. |
| 4 | [Test IDs](tests/playwright-concepts/4-getByTestId.spec.ts) | `getByTestId`, click actions, and visibility assertions for cookie controls. |
| 5 | [CSS locators](tests/playwright-concepts/5-getByLocators-css.spec.ts) | CSS ID, class, and child selectors; locator chaining; text and visibility checks. |
| 6 | [Locator relationships](tests/playwright-concepts/6-getByLocators-childrenParents.spec.ts) | Child and parent locators; `first()`, `last()`, `nth()`, and `all()`. |
| 7 | [Keyboard actions](tests/playwright-concepts/7-keyboardActions-fillPress.spec.ts) | `fill()`, `type()`, `press()`, and keyboard key actions. |
| 8 | [Click options](tests/playwright-concepts/8-keyboardActions-rightClickOptions.spec.ts) | Right-click, click position and modifier options, and multiple-selection assertions. |
| 9 | [Form controls](tests/playwright-concepts/9-selectListBoxOptions.spec.ts) | Checkbox `check()` and `uncheck()`; single and multiple `selectOption()`; selection assertions. |
| 10 | [Element state](tests/playwright-concepts/10-toBeVisibleEnabled.spec.ts) | `toBeVisible()` and `toBeEnabled()` assertions around an interaction. |
| 11 | [Cookies](tests/playwright-concepts/11-cookies.spec.ts) | Browser-context `addCookies()`, page reload, and cookie-banner assertion. |
| 12 | [Stored form data](tests/playwright-concepts/12-simpleStorage.spec.ts) | Saving form values, reloading, and asserting persisted input values. |
| 13 | [Preloaded storage](tests/playwright-concepts/13-preloadedStorage.spec.ts) | `test.use({ storageState })` with cookies and local storage. |
| 14 | [Browser evaluation](tests/playwright-concepts/14-localStorageEvaluate.spec.ts) | `page.evaluate()` to set local storage, reload, and verify restored values. |
| 15 | [Dialog events](tests/playwright-concepts/15-dialogueEventHandler.spec.ts) | `page.on("dialog")`, dialog messages, `accept()`, and `dismiss()`. |
| 16 | [Browser error events](tests/playwright-concepts/16-consoleErrorEventHandlerSoftFail.spec.ts) | Console, page-error, response, and failed-request listeners; `expect.soft()`. |
| 17 | [Request events](tests/playwright-concepts/17-requestsEventHandler.spec.ts) | Request and failed-request listeners; request URLs and resource types; file-level `test.use()`; soft assertion. |
| 18 | [File transfer](tests/playwright-concepts/18-filesUploadDownload.spec.ts) | `setInputFiles()` with paths and buffers; download event waiting, filename, and `saveAs()`. |
| 19 | [Form scenarios](tests/playwright-concepts/19-formSubmissionCases.spec.ts) | Required-field validation, submission, cancellation, clearing, dialogs, and saved form state. |
| 20 | [Reusable form helpers](tests/playwright-concepts/20-refactoredFormSubmissionCases.spec.ts) | Form helper functions, dialog listeners, cookie setup, and local-storage checks with `page.evaluate()`. |
| 21 | [Test annotations](tests/playwright-concepts/21-annotationsFailSkipFixmeOnly.spec.ts) | `test.fail`, `test.skip`, and `test.fixme`. |
| 22 | [Hooks](tests/playwright-concepts/22-hooks.spec.ts) | `beforeAll`, `beforeEach`, `afterEach`, and `afterAll`. |
| 23 | [Grouped hooks](tests/playwright-concepts/23-describeWithHooks.spec.ts) | `test.describe`, nested groups, and file- and group-level `beforeEach`. |
| 24 | [Group annotation](tests/playwright-concepts/24-describeWithAnnotations.spec.ts) | `test.describe.skip`. |
| 25 | [Tags](tests/playwright-concepts/25-tags.spec.ts) | Test and group tags for filtered execution. |
| 26 | [Configuration layers](tests/playwright-concepts/26-testUseConfigurationLayers.spec.ts) | File- and group-level `test.use()` overrides; manual browser contexts with locale settings. |
| 27 | [Viewport settings](tests/playwright-concepts/27-viewportTestsBrowsers.spec.ts) | `test.use()` browser-type and viewport options. |
| 28 | [Device emulation](tests/playwright-concepts/28-viewPortTestsIphone.spec.ts) | An iPhone device preset applied through `test.use()`. |
| 29 | [Geolocation](tests/playwright-concepts/29-geoLocation.spec.ts) | Geolocation and permission settings through `test.use()`. |

## UI workflows

| # | Spec | Workflow and Playwright techniques |
| --- | --- | --- |
| 1 | [Locating Toolshop elements](tests/ui-workflows/module1-test.spec.ts) | Navigation, page title and URL checks, role/label/text/test-ID locators, filtered product cards, price text, counts, and negative assertion. |
| 2 | [Controls and pagination](tests/ui-workflows/module2-test.spec.ts) | Category dropdown, sort select, checkboxes, radio buttons, invalid login feedback, pagination, and polling for loaded images. |
| 3 | [Cart table](tests/ui-workflows/module3-tables-test.spec.ts) | Add products to cart; scoped card and row locators, cart badge, table headers and dynamically selected cells, quantity and total assertions. |
| 4 | [Scrolling tables](tests/ui-workflows/module4-scrolling-test.spec.ts) | Vertical and horizontal scrolling, `scrollIntoViewIfNeeded()`, `locator.evaluate()` for scroll metrics, viewport/attachment assertions, and table-cell checks. |
| 5 | [Sorting tables](tests/ui-workflows/module5-sorting-test.spec.ts) | Role and CSS locator intersection with `and()`, column-header clicks, `aria-sort` assertions, and reading grid/table cells. |

## Fixture scenarios

| # | Spec | Playwright concepts demonstrated |
| --- | --- | --- |
| 1 | [Guest and automatic fixtures](tests/fixture-scenarios/30-fixturesGuestUserWithAuto.spec.ts) | Extended `test` with a catalog page object fixture and an automatic browser-error fixture; lazy fixture use, `expect.poll()`, and data-driven catalog checks. |
| 2 | [Shared account authentication setup](tests/fixture-scenarios/31-auth.setup.ts) | Setup project test, login page object fixture, UI authentication, and `browserContext.storageState({ path })` to save authenticated state. |
| 3 | [Shared authenticated reads](tests/fixture-scenarios/31-fixturesAuthRead.spec.ts) | Project dependency and saved `storageState`; authenticated page assertions, token extraction from browser storage, and an API request with the token. |
| 4 | [Worker accounts and favourites](tests/fixture-scenarios/32-fixturesStateful.spec.ts) | Worker-scoped account allocation with `parallelIndex`, worker-scoped login with a fixture timeout, overridden `storageState`, parallel state-changing tests, API helpers, and test-scoped favourites setup and teardown. |

## Map workflow

| # | Spec | Workflow and Playwright techniques |
| --- | --- | --- |
| 1 | [Map search and screenshot](tests/maps/ARLO-MAPS.spec.ts) | Search a map and assert five results; test tags, per-test timeout, filtered test-ID locators, `pressSequentially()`, `expect.poll()` for map stability, and a masked screenshot assertion with image-difference tolerances. |

The examples use a small local practice app, the hosted Toolshop demo, and other public sites. They are learning examples rather than exhaustive coverage of those applications.

## Repository layout

- `app/` — local practice app started by Playwright.
- `tests/` — exercises grouped by concept, UI workflow, fixture scenario, and map test.
- `pages/` — page objects.
- `fixtures/` — custom Playwright fixtures.
- `api/` — reusable API request helpers.
- `data/` — data files used by the tests.

## Run locally

Use the Node.js version in [`.nvmrc`](.nvmrc), then install dependencies and Playwright browsers:

```powershell
npm ci
npx playwright install
```

The authenticated Toolshop scenarios read these settings from `.env`:

```text
TOOLSHOP_EMAIL
TOOLSHOP_PASSWORD
TOOLSHOP_WORKER_0_EMAIL
TOOLSHOP_WORKER_0_PASSWORD
TOOLSHOP_WORKER_1_EMAIL
TOOLSHOP_WORKER_1_PASSWORD
```

```powershell
npm run lint
npx tsc --noEmit
npx playwright test
```

## Test run evidence

The saved [Playwright HTML report](latest-test-run.html) records **116 passed, 5 skipped, and 0 failed** tests from a 121-test run. It is a snapshot of that run; later test runs do not update it automatically.

GitHub's file view shows the HTML source. Download the file and open it in a browser to view the report as a page.
