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

## Project structure

- `src/main.ts` initializes the app; `src/App.vue` contains the shared shell.
- `src/router/index.ts` maps URLs to page entry points in `src/views/`.
- `src/features/` groups page-specific implementation for the blog, gallery, home, and VSRG pages.
- `src/components/` contains shared UI; `src/assets/` contains shared styles and images.
- `src/content/` and `public/blog/` hold author-edited content. `scripts/` contains authoring and validation commands.

## Design system

The Design DNA guide at `/design-system/` defines Observatory as the dark mode and Field Monograph as the light mode. The shared site uses the quieter, glow-attenuated second-route feel, preserves the personal signature logo, and uses the Observatory emblem as supporting artwork. Typography uses Instrument Serif / Segoe UI / JetBrains Mono. Theme tokens live in `src/assets/theme.css`; reusable editorial structure lives in `src/assets/editorial.css`, `src/components/EditorialSection.vue`, and `src/components/HeroTextComp.vue`. Audio is out of scope.

## Authoring content

Start here for the content you want to change:

| Content | Edit |
| --- | --- |
| Blog posts | `public/blog/*.md`; use `npm run new:post -- "Title"` to create one |
| Home achievements, updates, and projects | `src/content/home-feed/` |
| Featured project grouping and order | `src/features/home/ProjectTimelineComp.vue` |
| Supporting project selection and order | `src/views/HomeView.vue` |
| Career timeline | `src/features/home/career.ts` |
| Gallery descriptions and order | `src/content/gallery.json` and `src/assets/gallery/` |
| VSRG patterns and express tracks | `src/features/vsrg/vsrg.pattern.ts` and `src/features/vsrg/vsrg.express.ts` |
| FRModel project page | `src/views/FRModelView.vue` and `src/assets/frmodel/` |
| Navigation links | `src/data/navItems.ts` |
| Profile links | `src/data/profiles.ts` |

See the [authoring guide](AUTHORING.md) for examples, previews, checks, and publishing.

## Zed

Open the repository in Zed and run `task: spawn` to select **Dev Server**, **Production Build**, **Lint**, or **Type Check**. These project tasks are defined in `.zed/tasks.json` and use the npm scripts in `package.json`; make sure Node.js and npm are available in Zed's terminal environment.
