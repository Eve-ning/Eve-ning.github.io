# Content authoring guide

This site uses files rather than a CMS. Install dependencies with `npm ci` if
you haven't already, then run `npm run dev` to preview changes locally.

## Blog posts

Create a post:

```sh
npm run new:post -- "My post title"
```

This creates `public/blog/YYYY-MM-DD-my-post-title.md`, using today's local date.
The filename becomes the post URL, such as `/blog/2026-01-15-my-post-title`.
Changing it later changes the URL.

Edit the generated file. The section between the `---` lines is YAML frontmatter;
the rest is Markdown:

```md
---
title: "My post title"
excerpt: "A short summary for the blog index."
tags: [Vue, Web Development]
type: programming
link: https://example.com
---

## Introduction

Write the post here.
```

- `title` is required. Quote text containing YAML-special characters such as `:`.
- `excerpt`, `tags`, `type`, and `link` are optional; omit `type` or `link` if not needed.
- `type`, when present, must be `general`, `vsrg`, `game`, `programming`, `project`, or `achievement`.
- The date comes from the filename. Posts are ordered newest first.

Use ordinary Markdown for headings, links, lists, and fenced code blocks. The blog
also supports math, footnotes, and Mermaid diagrams. For a local image, place it
under `public/`, for example `public/blog-images/example.png`, and reference it as
`![Description of image](/blog-images/example.png)`.

## Gallery

1. Add a `.jpg`, `.jpeg`, `.png`, or `.webp` image to `src/assets/gallery/`.
2. Add an entry to `src/content/gallery.json`:

   ```json
   {
     "filename": "example.jpg",
     "description": "A useful description of the image"
   }
   ```

Keep the entries in display order. Each image needs a unique manifest entry and
non-empty description; use commas between entries. The content check reports
missing files, unlisted images, and duplicate entries.

## Home: updates, achievements, and projects

Add a Markdown file to the appropriate folder under `src/content/home-feed/`:

- `updates/`: a short update; include a date.
- `achievements/`: a highlight; name the file like `08-my-achievement.md`.
- `projects/major/`: projects used in featured stories.
- `projects/other/`: candidates for the supporting-project list.
- `projects/archive/`: historical entries that are validated but not displayed.

Project filenames also use a two-digit prefix, such as `18-my-project.md`.
Each entry needs a unique kebab-case `id`, a `title`, and a `category`; project
entries use `category: project`. Categories are `general`, `vsrg`, `game`,
`programming`, `project`, and `achievement`. An update might look like this:

```md
---
id: my-update
title: "A new release"
category: project
date: '2026-01-15'
link: https://example.com
linkText: Read more
---

A short description in Markdown.
```

`date`, `link`, `linkText`, and the body are optional except that updates require
a real `YYYY-MM-DD` date. Links must be HTTP(S) URLs or local paths beginning
with `/`. Highlights are sorted newest first; undated achievements follow them
in filename order.

Adding a project file alone does not display it on Home:

- For a featured story, add its ID to `FEATURED_STORIES` in
  `src/features/home/projectSelection.ts`. The first project supplies the
  story's main title link and description; additional IDs add related links.
  Supply non-empty `disciplines`, `languages`, and `technologyGroups` across
  the story's projects. See an existing featured project for the format.
- For a supporting project, add its ID to `SUPPORTING_PROJECT_IDS` in
  `src/features/home/projectSelection.ts`.

The lists control selection and order. To add project metadata, use engineering
disciplines in `disciplines`, languages in `languages`, and labeled lists of
tools in `technologyGroups`, as shown by existing major project files.

## Other site content

- **Career:** edit `CAREER` in `src/features/home/career.ts`; follow the
  existing entries for roles, dates, tags, summary, and optional project link.
- **VSRG patterns:** add an object to `PATTERN_CONTENT` in
  `src/features/vsrg/vsrg.pattern.ts`. Follow the existing examples: `keys`
  sets the number of columns, each `data` string is one row, spaces are empty
  columns, and `o` is a note. Use existing `PATTERN_TAG` values; new tags also
  need an entry in `PATTERN_META`.
- **Express tracks:** add an object to `EXPRESS_SONGS` in
  `src/features/vsrg/vsrg.express.ts`, with `title`, `artist`, `stage`,
  `version`, and `desc`. Array order is display order.
- **Profile links:** edit shared URLs, icons, and labels in `src/data/profiles.ts`.
  Home and footer each choose which profiles to display.
- **Project pages:** edit the relevant file in `src/views/`; FRModel's page is
  `src/views/FRModelView.vue`, with images in `src/assets/frmodel/`. For a new
  page, add its route in `src/router/index.ts`; add a navigation link in
  `src/data/navItems.ts` if needed.

## Preview and check

1. Run `npm run dev` and open the local address it prints.
2. Open the affected page and check the content, images, and links.
3. For blog posts, refresh after editing the body. If you change frontmatter
   while the server is running, run `npm run content:prepare` in another
   terminal, then refresh to update the blog index.
4. Run `npm run content:check` before submitting. It validates blog frontmatter,
   gallery entries, and home content. For TypeScript or Vue changes, also run
   `npm run type-check` and `npm run lint`.

## Submit and publish

Commit the content and any local images, and open a pull request. CI runs the project
checks; after changes reach `main`, GitHub Actions builds and deploys the site.

Every Markdown file in `public/blog/` is published, even if unfinished. Keep drafts
outside `public/` until ready; files committed to a public repository are still
public even when they are not published on the site.
