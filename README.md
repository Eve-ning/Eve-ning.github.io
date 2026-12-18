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

The Design DNA guide at `/design-system/` defines Observatory as the dark mode and Field Monograph as the light mode. The shared site uses the quieter, glow-attenuated second-route feel, preserves the personal signature logo, and uses the Observatory emblem as supporting artwork. Typography uses Cormorant Garamond / Plus Jakarta Sans / JetBrains Mono. Theme tokens live in `src/assets/theme.css`; reusable editorial structure lives in `src/assets/editorial.css`, `src/components/EditorialSection.vue`, and `src/components/HeroTextComp.vue`. Audio is out of scope.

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

### Blog posts

Create a dated Markdown post with a starter template:

```sh
npm run new:post -- "A title for the post"
```

This creates `public/blog/YYYY-MM-DD-a-title-for-the-post.md` with YAML frontmatter and a short outline. Edit the file in your editor; `title` is required, while `excerpt`, `tags`, `type`, and `link` are optional. Use one of `general`, `vsrg`, `game`, `programming`, `project`, or `achievement` for `type`.

The blog index is generated from every Markdown file in `public/blog`; there is no separate post-ID registry to update. Every post in that folder is included in the published site, including unfinished posts. The index is prepared when the dev server starts and during production builds. After editing post metadata while the dev server is running, run `npm run content:prepare` and refresh the browser to see the updated index. To check content without building, run:

```sh
npm run content:check
```

### Gallery images

1. Add a `.jpg`, `.jpeg`, `.png`, or `.webp` image to `src/assets/gallery`.
2. Add its filename and accessible description to `src/content/gallery.json`.

The content check reports missing files, unlisted images, duplicate entries, and missing descriptions. Image ordering in the JSON file is the display order.

### Home feed

Each Home feed entry is its own Markdown file under `src/content/home-feed/achievements`, `updates`, or `projects` (`major` and `other`). For example:

```md
---
id: reamber
title: re:amber
category: project
link: https://github.com/Eve-ning/reamber
linkText: View Project
disciplines:
  - Desktop App Development
  - Developer Tools
languages:
  - C++
technologyGroups:
  - label: Frameworks & Libraries
    items:
      - Qt
      - Boost
  - label: Build
    items:
      - CMake
---

An osu! game mapping tool that evolved from a CLI into a GUI tool.

I recreated it using the more flexible Qt framework.
```

Add the file to the matching folder. Achievement filenames start with a two-digit number to control their display order; project filenames use the same format for consistency. To show a project on Home, also add its ID to the featured-story list in `src/features/home/ProjectTimelineComp.vue` or the supporting-project list in `src/views/HomeView.vue`; those lists control selection, grouping, and order. Updates are displayed newest first and need a `date` in `YYYY-MM-DD` format. A stable, unique kebab-case `id`, `title`, and category (`general`, `vsrg`, `game`, `programming`, `project`, or `achievement`) are required. Dates and links are optional for achievements and projects. Featured-story lead entries require non-empty `disciplines`, `languages`, and `technologyGroups` lists; related repository links may omit them. Use engineering disciplines rather than technology names for `disciplines`; technology inventories belong in grouped `technologyGroups`. Other project entries may include these lists when useful. Store work kept for historical reference under `projects/archive`; it is validated but not shown on the site. Home shows the featured projects in editorial order, then Highlights, then a compact list of selected supporting projects. Related repositories can be grouped together in the Home view without making each one a separate featured story.

Write descriptions as ordinary Markdown after the closing frontmatter delimiter. The content check validates each file's frontmatter, IDs, categories, links, dates, folder, and filename before the site is built.

Run `npm run content:check` to validate all local content. The same check runs before the build and type-check.

## Zed

Open the repository in Zed and run `task: spawn` to select **Dev Server**, **Production Build**, **Lint**, or **Type Check**. These project tasks are defined in `.zed/tasks.json` and use the npm scripts in `package.json`; make sure Node.js and npm are available in Zed's terminal environment.
