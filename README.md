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

## Design system

The shared Observatory palette, four typography sizes, and three corner-radius roles are defined in `src/assets/theme.css`. Cormorant Garamond at medium weight is reserved for large editorial titles; DM Sans is used for body text, small headings, metadata, and UI. Both the light archival and dark Observatory themes share a sparse blueprint grid and lunar watermark; grain is softened in light mode and more atmospheric in dark mode. Page headers and discovery layouts use a left editorial/content rail with contextual profile or filter indexes to the right, stacking vertically on narrow screens. The Design DNA guide is available at `/design-system/`; `design.html` remains a local visual reference and is not included in the production build.

## Authoring content

### Blog posts

Create a dated Markdown post with a starter template:

```sh
npm run new:post -- "A title for the post"
```

This creates `public/blog/YYYY-MM-DD-a-title-for-the-post.md` with YAML frontmatter and a short outline. Edit the file in your editor; `title` is required, while `excerpt`, `tags`, `type`, and `link` are optional. Use one of `general`, `vsrg`, `game`, `programming`, `project`, or `achievement` for `type`.

The blog index is generated from every Markdown file in `public/blog`; there is no separate post-ID registry to update. The index is prepared automatically by the dev server and production build. To check content without building, run:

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

Add the file to the matching folder. Achievement filenames start with a two-digit number to control their display order; project filenames use the same format for consistency. Featured story and supporting-project display order is defined in the Home components. Updates are displayed newest first and need a `date` in `YYYY-MM-DD` format. A stable, unique kebab-case `id`, `title`, and category (`general`, `vsrg`, `game`, `programming`, `project`, or `achievement`) are required. Dates and links are optional for achievements and projects. Featured-story lead entries require non-empty `disciplines`, `languages`, and `technologyGroups` lists; related repository links may omit them. Use engineering disciplines rather than technology names for `disciplines`; technology inventories belong in grouped `technologyGroups`. Other project entries may include these lists when useful. Store work kept for historical reference under `projects/archive`; it is validated but not shown on the site. Home shows the featured projects in editorial order, then Highlights, then a compact list of selected supporting projects. Related repositories can be grouped together in the Home view without making each one a separate featured story.

Write descriptions as ordinary Markdown after the closing frontmatter delimiter. The content check validates each file's frontmatter, IDs, categories, links, dates, folder, and filename before the site is built.

Run `npm run content:check` to validate all local content. The same check runs before the build and type-check.

## Zed

Open the repository in Zed and run `task: spawn` to select **Dev Server**, **Production Build**, **Lint**, or **Type Check**. These project tasks are defined in `.zed/tasks.json` and use the npm scripts in `package.json`; make sure Node.js and npm are available in Zed's terminal environment.
