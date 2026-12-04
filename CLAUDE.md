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

- **`data/profile.ts` is the single source of truth for all site content**: `profile` (incl. the `status` badge), `stats` (hero numbers), `projects`, `experience`, `skills`, `education`, plus `getProject(slug)` and `siteUrl`. Pages and components contain layout only; add/change text here rather than hard-coding it in JSX.
- **`siteUrl`** is derived from `NEXT_PUBLIC_SITE_URL`, falling back to `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`. Everything absolute (metadataBase, canonical URLs, sitemap, robots, JSON-LD) depends on it.
- **Projects**: `app/projects/[slug]/page.tsx` uses `generateStaticParams` over `projects`, so adding an entry to the `projects` array automatically adds a page, a sitemap entry and a JSON-LD ItemList entry. Projects are deliberately text-only: the owner asked for no project images/screenshots, so don't add any (the only image is the site-wide `app/opengraph-image.png` link preview). Each project also has a `group` (`crm` | `web` | `tools`, titles/leads in `groups`) that decides its home-page section, and a `oneLine` used on the resume. An empty `url` renders an "internal tool, no public link" note instead of a link. `leadFlow: true` shows the lead-journey steps (`leadFlow` array, `components/LeadFlow.tsx`) on that project's page; the home page shows them in `#lead-flow` inside the `#crm` section.
- **Positioning**: the owner wants PHP and WordPress emphasised over React. Keep PHP/WordPress first in skills, intro and keywords.
- **Light/dark theme**: **dark is the default** (owner's request), regardless of system setting. Colour tokens are CSS variables in `globals.css`: light values on `:root`, dark values on `:root:not([data-theme="light"])`. The print block uses `:root:root:root` to beat that selector so printing/PDF is always light. `components/ThemeToggle.tsx` sets `data-theme` and stores it in `localStorage`; an inline script in `app/layout.tsx` applies the saved choice before paint (hence `suppressHydrationWarning` on `<html>`). Use variables, never hard-coded light colours; solid buttons use `--ink` background with `--paper` text. `--deep` is the always-dark surface (contact, footer).
- **SEO**: site-wide metadata lives in `app/layout.tsx` (title template, OG/Twitter, robots, hreflang `en-IN`); project pages override via `generateMetadata`. Structured data is emitted as inline `<script type="application/ld+json">`: `components/JsonLd.tsx` on the home page (WebSite, ProfilePage, Person, ItemList) and CreativeWork + BreadcrumbList on project pages. JSON is escaped with `.replace(/</g, "\\u003c")`; keep that when adding JSON-LD. `@id`s use `${siteUrl}/#person` etc. so graphs link across pages.
- **Contact**: deliberately no form (the owner asked to remove it). `#contact` is a band of direct links (mailto, tel, LinkedIn, resume) built from `profile`. No API routes; the only client component is `ThemeToggle`.
- **Home page layout** is kept short on purpose ("small smart portfolio"): compact single-column hero (intro + `stats`; the owner asked to remove the request-trace box, so don't add a hero visual), `#crm` (CRM cards + lead flow), `#work` (websites), `#tools` (automation/internal tools), experience and skills side by side, contact band. Projects render as a numbered, text-only row list (`.plist`/`.prow` in `components/ProjectCards.tsx`), not boxed cards; full details live only on project pages. A moving skills strip (`.ticker`, from `highlights` in profile.ts) sits under the hero, and the lead flow is an unboxed timeline. The owner disliked the boxy card look, so prefer rules/lines over bordered boxes. Don't re-add long sections to the home page.
- **Resume**: `/resume` (`app/resume/page.tsx`) renders the whole resume from `data/profile.ts` and prints cleanly. `public/Pooja_Datal_Web_Developer.pdf` is generated from it: after content changes, `npm run build && npx next start -p 3100`, then `chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/Pooja_Datal_Web_Developer.pdf http://localhost:3100/resume`. The site URL is hidden on the resume when `siteUrl` is localhost.
- **Motion** is CSS-only and SEO-safe: scroll reveals use `animation-timeline: view()` inside `@supports` + `prefers-reduced-motion: no-preference` (unsupported browsers just show content); the hero h1/intro are never animated (protects LCP); only transform/opacity animate (CLS 0). Header shadow and reading-progress bar use `scroll()` timelines. Keep new animations to these rules.
- **SEO section** `#seo` renders `seo` from profile.ts (technical SEO points + what this site itself does).
- **Styling**: one global stylesheet, `app/globals.css` (no Tailwind/CSS modules). Decoration is CSS-only patterns (dot grid in hero/detail/resume, diagonal hatch on `.section-tint`, line grid on contact) rather than photos; pattern colours come from `--dot` / `--hatch` / `--glow-*` so they adapt to dark mode. Single accent colour `--accent` (indigo). Fonts are loaded via `next/font/google` in the layout and exposed as CSS variables `--font-display` / `--font-body`.
- Path alias `@/*` maps to the project root.
- The resume PDF at `public/Pooja_Datal_Web_Developer.pdf` is referenced by `profile.resume`; keep the filename stable.
- Worldwide Market Reports is core PHP + jQuery + Bootstrap behind Cloudflare (verified from its headers). The owner asked to remove NameHippo and Nspiresoft from the projects; don't re-add them.
