# Portfolio

Personal website of Enrique Martínez. Work in progress.

## Local development

Use Node.js 24 and run `npm ci`. Start the development server with `npm run dev` and open the URL printed by Vite. Restart the command after changing the page component.

## Architecture

React renders the page to static HTML in `src/build.tsx`. Vite processes the generated `index.html` and writes the production site to `dist/`. The current page requires no browser JavaScript. Edit the source component directly because each build replaces the generated HTML.

## Checks

- `npm run typecheck` checks TypeScript without emitting files.
- `npm run build` checks types and generates the production site.
- `npm test` runs a fresh build and checks the resulting homepage using the Node.js test runner.
- `npm run preview` serves the latest production build locally.

## Continuous integration

GitHub Actions runs one Ubuntu job on pull requests targeting
main and pushes to main.

The workflow uses the Node.js version specified in .nvmrc
and caches npm downloads.

The following checks run sequentially:

1. Install dependencies with `npm ci`.
2. Check types with `npm run typecheck`.
3. Build the static website with `npm run build:site`.
4. Run smoke tests with `npm run test:smoke`.

For local development, run `npm test` to execute all checks
with a fresh build.