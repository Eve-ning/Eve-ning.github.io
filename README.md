# Evening's personal website

This is a Vue 3 single-page application built with Vite and deployed to GitHub Pages.

## Requirements

- Node.js 22.13 or newer
- npm (the version bundled with Node.js is recommended)

## Development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

## Checks and production build

```sh
npm run type-check
npm run lint
npm run build
```

The production build is written to `docs/`. The GitHub Actions workflow publishes that directory to the `gh-pages` branch. The root base path and `public/404.html` support this user-site deployment and client-side routes.

Pull requests and pushes to `main` run lint, type-check, and production-build checks in GitHub Actions.

## IntelliJ IDEA

Open the repository as a project and select one of the shared configurations in the Run menu: **Dev Server**, **Production Build**, **Lint**, or **Type Check**. These configurations use the npm scripts in `package.json`; make sure IntelliJ has a Node.js interpreter configured for the project.
