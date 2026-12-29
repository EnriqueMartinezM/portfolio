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
