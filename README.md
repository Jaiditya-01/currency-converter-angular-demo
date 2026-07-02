# Currency Converter (Angular)

## Overview

This repository currently contains a single Angular component for converting selected currencies into Indian Rupees using fixed exchange rates.

## Included files

- `project.component.ts` — conversion logic and component class
- `project.component.html` — component template and input controls
- `project.component.css` — component styling
- `project.component.spec.ts` — test file placeholder

## What this component does

- Lets the user select a currency from a dropdown
- Accepts a quantity
- Converts that quantity to Indian Rupees (INR) using hard-coded conversion rates

## Current status

This folder is not a complete Angular application yet.

### Missing files for a runnable repository

To publish as a full Angular project, you should add or generate these files at minimum:

- `package.json`
- `angular.json`
- `tsconfig.json`
- `src/main.ts`
- `src/index.html`
- `src/app/app.module.ts`
- `src/app/app.component.*`

If you want to publish just this component as a code sample, the README still documents its purpose and usage.

## How to use this component

1. Create or open an Angular project.
2. Add this component to the project under `src/app/project/`.
3. Register the component in `AppModule`.
4. Place the component selector in a template, for example:

```html
<app-project></app-project>
```

## Notes and improvements

- The component currently uses fixed exchange rates; real applications should use a currency API for current rates.
- The conversion uses `parseInt(...)`, which only handles whole numbers. Use `parseFloat(...)` or stronger validation for decimal amounts.
- The template uses `placeholder="{{conv}}"` for the output. It would be better to bind the output value directly and make the field read-only.
- The button inside the form should specify `type="button"` to avoid form submission reloads.

## Publishing to GitHub

1. Initialize a Git repository in this folder:

```bash
git init
```

2. Add files and commit:

```bash
git add .
git commit -m "Add currency converter component"
```

3. Create a repository on GitHub.
4. Add the GitHub remote and push:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## Recommended next step

If your goal is a publishable Angular repo, generate a full Angular application and then copy these files into the app module structure.
