# Currency Converter (Angular)

## Overview

This repository is a complete Angular project for converting selected currencies into Indian Rupees (INR) using fixed exchange rates.

## Project structure

- `package.json` — npm scripts and dependencies
- `angular.json` — Angular CLI workspace configuration
- `tsconfig.json` / `tsconfig.app.json` / `tsconfig.spec.json` — TypeScript configuration
- `karma.conf.js` — test runner configuration
- `src/index.html` — application shell
- `src/main.ts` — Angular bootstrap code
- `src/polyfills.ts` — required polyfills
- `src/styles.css` — global styles
- `src/app/app.module.ts` — root Angular module
- `src/app/app.component.*` — root app shell
- `src/app/project/project.component.*` — currency converter feature component

## What it does

The app lets the user:

- choose a currency from a dropdown
- enter an amount
- convert that amount to INR using pre-defined exchange rates
- see the converted result immediately

## Supported currencies

- USD — United States Dollar
- EUR — Euro
- GBP — British Pound Sterling
- AUD — Australian Dollar
- CAD — Canadian Dollar
- CHF — Swiss Franc
- CNY — Chinese Yuan
- JPY — Japanese Yen
- SGD — Singapore Dollar
- AED — United Arab Emirates Dirham
- SAR — Saudi Riyal
- BHD — Bahraini Dinar
- PKR — Pakistani Rupee
- BDT — Bangladeshi Taka
- NPR — Nepalese Rupee

## How to run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open the app in your browser at:

```text
http://localhost:4200
```

## How to use the app

- Choose a currency from the dropdown.
- Enter the amount you want to convert.
- Click `Convert to INR`.
- The converted value appears below the button.

## Notes and improvements

- The currency exchange rates are fixed in the component.
- For up-to-date rates, replace the fixed rates with a live currency exchange API.
- The current implementation validates amount input and rejects invalid values.

## Publishing to GitHub

1. Initialize a Git repository in this folder if you have not already:

```bash
git init
```

2. Stage and commit the files:

```bash
git add .
git commit -m "Initial Angular currency converter app"
```

3. Create a GitHub repository.
4. Add the remote and push:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## Recommended enhancements

- Add live exchange rate fetching from an API.
- Improve accessibility and keyboard navigation.
- Add unit tests for the currency converter logic.
- Support converting to multiple target currencies instead of always INR.
