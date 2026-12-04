# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; all pages are statically pre-rendered
npm run lint    # eslint (flat config: next core-web-vitals + typescript)
```

There is no test suite. Verify changes with `npm run build` and `npm run lint`.

## Sibling copy

The parent folder also holds `../pooja-portfolio-UPLOAD/`, an otherwise identical copy without `node_modules`, `.next` or `next-env.d.ts`. The owner drags it into GitHub's web uploader (see README.md). It is not a git checkout and nothing syncs it. When you change source files here, ask whether to mirror the change into the UPLOAD copy, and never copy build output or `node_modules` into it.

## Next.js version caveat

This project uses Next.js 16.5 / React 19.3 (see AGENTS.md). Read `node_modules/next/dist/docs/` before using unfamiliar APIs. Notable conventions already in use:
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`.
- Pages and layouts use the global generated types `PageProps<"/route">` / `LayoutProps<"/">`, and `params` is a Promise (`const { slug } = await params`).
- With `cacheComponents`, `new Date()` in `sitemap.ts` makes it dynamic; `lastModified` is deliberately omitted.
- SEO files use the metadata file conventions: `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/opengraph-image.png` (+ `.alt.txt`), `app/icon.svg`, `app/apple-icon.png`.

## Architecture

A single-person portfolio site deployed on Vercel. The owner is non-technical and edits content through the GitHub web UI (see README.md), so keep content editable in one place.

- **`data/profile.ts` is the single source of truth for all site content**: `profile`, `trace` (hero "request trace" bars), `projects`, `experience`, `skills`, `education`, plus `getProject(slug)` and `siteUrl`. Pages and components contain layout only; add/change text here rather than hard-coding it in JSX.
- **`siteUrl`** is derived from `NEXT_PUBLIC_SITE_URL`, falling back to `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`. Everything absolute (metadataBase, canonical URLs, sitemap, robots, JSON-LD, the contact form's redirect) depends on it.
- **Projects**: `app/projects/[slug]/page.tsx` uses `generateStaticParams` over `projects`, so adding an entry to the `projects` array automatically adds a page, a sitemap entry (with its image) and a JSON-LD ItemList entry. Each project needs an `image` in `public/projects/` (rendered by `components/ProjectShot.tsx` via `next/image`; SVGs are served unoptimized automatically). The current images are illustrative SVG UI screenshots, not real captures. An empty `url` renders an "internal tool, no public link" note instead of a link. `leadFlow: true` shows the lead-journey steps (`leadFlow` array, `components/LeadFlow.tsx`) on that project's page; the home page always shows them in `#lead-flow`.
- **Positioning**: the owner wants PHP and WordPress emphasised over React. Keep PHP/WordPress first in skills, intro and keywords.
- **Light/dark theme**: colour tokens are CSS variables in `globals.css`, with dark values applied via `prefers-color-scheme` unless `<html data-theme>` overrides it. `components/ThemeToggle.tsx` sets `data-theme` and stores it in `localStorage`; an inline script in `app/layout.tsx` applies the saved choice before paint (hence `suppressHydrationWarning` on `<html>`). Use variables, never hard-coded light colours; solid buttons use `--ink` background with `--paper` text. `--deep` is the always-dark surface (contact, footer).
- **SEO**: site-wide metadata lives in `app/layout.tsx` (title template, OG/Twitter, robots, hreflang `en-IN`); project pages override via `generateMetadata`. Structured data is emitted as inline `<script type="application/ld+json">`: `components/JsonLd.tsx` on the home page (WebSite, ProfilePage, Person, ItemList) and CreativeWork + BreadcrumbList on project pages. JSON is escaped with `.replace(/</g, "\\u003c")`; keep that when adding JSON-LD. `@id`s use `${siteUrl}/#person` etc. so graphs link across pages.
- **Contact form** (`app/page.tsx`): a plain HTML POST to FormSubmit (`https://formsubmit.co/<profile.email>`) with hidden `_next` redirecting to `/thanks`, plus a `_honey` honeypot. No API routes; the only client component is `ThemeToggle`. `/thanks` is disallowed in `robots.ts`.
- **Styling**: one global stylesheet, `app/globals.css` (no Tailwind/CSS modules). Fonts are loaded via `next/font/google` in the layout and exposed as CSS variables `--font-display` / `--font-body`.
- Path alias `@/*` maps to the project root.
- The resume PDF at `public/Pooja_Datal_Web_Developer.pdf` is referenced by `profile.resume`; keep the filename stable.
