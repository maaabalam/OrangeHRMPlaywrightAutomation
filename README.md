# OrangeHRM Playwright Automation

Playwright end-to-end tests for the OrangeHRM web application, written in TypeScript and organized around page objects and shared fixtures.

## Requirements

- Node.js (use an active LTS release)
- npm
- Playwright-supported browser binaries

## Install

```powershell
npm ci
npx playwright install
```

For GitHub Actions on Ubuntu, the workflow installs browser dependencies with:

```sh
npx playwright install --with-deps
```

## Environment configuration

Set `ENV` to one of the environment keys in `Env/Env.ts`. Currently, only `QA` has a URL configured; `Dev`, `Test`, and `Cert` must be given URLs before use.

PowerShell example:

```powershell
$env:ENV = 'QA'
$env:SECRET_KEY = '<your-local-encryption-key>'
npx playwright test
```

`SECRET_KEY` is used by `Utility/BasicUtility.ts` to decrypt the local credentials stored in `Env/Env.ts`. Do not commit the encryption key or other real credentials.

## Run tests

Run the full configured suite:

```powershell
npx playwright test
```

Run a single browser project:

```powershell
npx playwright test --project=chromium
```

Run one spec:

```powershell
npx playwright test tests/PIM.spec.ts --project=chromium
```

List discovered tests:

```powershell
npx playwright test --list
```

## Test organization

- `pages/` contains page objects for the OrangeHRM modules and shared page behavior.
- `fixtures/ClassInitialiseFixture.ts` creates the page objects and provides shared fixtures.
- `tests/` contains module-specific Playwright specs.
- `Utility/ExcelTestData.ts` reads employee test data from the workbook.
- `testData/employees.xlsx` contains the `Employees` worksheet used by the PIM data-driven test.

The PIM test named **Add an employee** looks up its row by matching the runtime test title with the `TC Name` column. Keep that cell exactly aligned with the test title. The worksheet must also contain `First Name`, `Middle Name`, `Last Name`, and `Employee ID` headers; header order may vary.

## Authentication

The `loginStateStorage` project runs `tests/Login.ts` before the browser projects that depend on it. It saves the authenticated browser state to `auth/user.json`, which the other projects use.

For local runs, login credentials are decrypted using `SECRET_KEY`. In GitHub Actions, add repository secrets named `USERNAME_SECRET_KEY` and `PASSWORD_SECRET_KEY`; the workflow passes them to the login test as environment variables. Never print secret values in logs.

## GitHub Actions

`.github/workflows/playwright.yml` runs tests on pushes and pull requests to `main` or `master`, and can also be started manually from the Actions tab. Manual runs offer a dropdown for `QA`, `Dev`, `Test`, and `Cert`; automatic runs default to `QA`.

The workflow uploads the HTML report as the `playwright-report` artifact, including when a prior step fails. Download it from the completed workflow run’s **Artifacts** section. To view a report generated locally:

```powershell
npx playwright show-report
```
