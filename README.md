# Playwright TypeScript Framework

This repository contains a Playwright + Cucumber test framework written in TypeScript.

## Clone the repository

```bash
git clone https://github.com/ghufrankhan/playwright-ts-framework.git
cd playwright-ts-framework
```

## Install prerequisites

Install the project dependencies:

```bash
npm install
```

Install the Playwright browser binaries:

```bash
npx playwright install
```

## Run the tests

Run the test suite:

```bash
npm test
```

## View the report

Open the Cucumber HTML report in your browser:

```bash
npm run report
```

The report is generated at `reports/cucumber-report.html`.

## Recommended VS Code extensions

Install these extensions for the best editing and test running experience:

```text
Playwright Test for VSCode (`ms-playwright.playwright`)
Cucumber (Gherkin) Full Support (`cucumberopen.cucumber-official`)
ESLint (`dbaeumer.vscode-eslint`)
```