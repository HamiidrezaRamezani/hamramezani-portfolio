# hamramezani.com — personal brand site

A bilingual (English LTR / Persian RTL) editorial site for **Ham Ramezani**, built with Next.js (App Router),
React, strict TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

> Sections marked **Draft / پیش‌نویس** (approach, services, skills, résumé details, sample work) are placeholders.
> Only facts the owner stated (Kalamechin, Mythicany, interests, Master's plan) are unmarked. Replace the drafts and
> delete their `sample: true` flag.

## Quick start

```bash
npm install
npm run dev            # http://localhost:3000  → redirects to /en
npm run check          # typecheck + lint + tests
npm run build          # Node production build (SSG for all pages)
npm start              # serve the Node build
npm run build:export   # static export to ./out + automated verification
```

Copy `.env.example` to `.env.local` to configure anything. Nothing is required to run.

## Structure

`/en/...` (default) and `/fa/...`:

* `/` — one scroll story: hero → about → approach to problem solving (pinned, scroll-driven steps) → how I can help
  businesses → work & personal projects → interests → résumé → contact. The page glow, header and side rail change per section.
* `/work` and `/work/[slug]` — all projects, with detail pages.
* `/resume` — print-friendly CV (+ optional `public/cv.pdf` download).
* `/contact` — channels (and a form only when an email/endpoint is configured).
* `sitemap.xml`, `robots.txt`, bilingual 404. Bare `/` redirects to `/fa` or `/en` by browser language.

## Add your photos, CV and links

* **Photos** — drop files into `public/images/` by name (see `public/images/README.md`): `portrait.jpg`, `about-1..3.jpg`,
  `<project-slug>-cover.jpg`, `<project-slug>-1..8.jpg`. A real file replaces the placeholder automatically on the next build.
* **CV** — put `public/cv.pdf`; the download button appears.
* **Contact links** — edit `src/config/contacts.ts` (email, LinkedIn, YouTube, Instagram, WhatsApp, Telegram, GitHub).
  Empty entries show as "not added yet".

## Architecture

```
src/
  app/            routes (App Router). [locale]/ has its own <html lang dir>.
  components/     ui/ · layout/ · features/ (interactive) · home/ (page sections) · art/ (generative SVG) · seo/
  content/        types.ts · repository.ts (interface) · providers/local | wordpress
  i18n/           config · routes (localizePath, switchLocalePath) · messages/{en,fa} · format · provider
  lib/            metadata · alternates · media · contact · site · nav
  styles/globals.css   design tokens, typography, motion, print
tests/            vitest (routing, content, contact, WordPress mappers)
scripts/verify-export.mjs
docs/WORDPRESS.md · docs/DEPLOYMENT.md · docs/BACKEND-NEEDS.md
```

* **Content layer** — pages never read data directly. They call `getContent()` which returns a
  `ContentRepository` (typed, async). `CONTENT_PROVIDER=local` (default) or `wordpress`. Add another CMS by
  implementing the interface.
* **i18n** — a small custom layer: typed dictionaries (Persian is type-checked against English), per-locale
  routing, `hreflang`/canonical, and a language switcher that jumps to the *equivalent* page (via `translationKey`),
  falling back to the section index when a translation is missing.
* **Design** — Obsidian / Graphite / Steel / Slate / Ice palette with one cool accent. Instrument Serif + Inter for
  Latin, Vazirmatn for Persian, JetBrains Mono for small labels. Persian has no letter-spacing or uppercase.
  No stock photos: covers and the hero are deterministic generative SVG. Real photos plug in via `MediaImage.src`.
* **Motion** — CSS scroll-driven reveals (progressive enhancement) and a few Framer Motion layout animations;
  everything respects `prefers-reduced-motion`.
* **Accessibility** — skip link, landmarks, visible focus, native `<dialog>` for the menu, labelled forms with an
  error summary, AA-contrast palette.

## Making it yours

1. Edit `src/content/providers/local/en.ts` / `fa.ts` (keep both in sync), or switch to WordPress (`docs/WORDPRESS.md`).
2. Fill `src/config/contacts.ts`; set site URL (and optionally contact mode) in `.env.local`.
3. Add photos and `cv.pdf`; replace `public/og.png` (1200×630) and `public/icon.svg`.
4. Remove `sample: true` flags as you replace content.

## Persian calendar

Dates use the Gregorian calendar with Persian digits by default. Set `NEXT_PUBLIC_FA_CALENDAR=persian` for Jalali.

## Documentation

* `docs/DEPLOYMENT.md` — Node vs static export, PHP-only hosting, what needs Node.
* `docs/WORDPRESS.md` — CPT `project`, Polylang/WPML, settings + profile endpoints, rebuild hooks.
* `docs/BACKEND-NEEDS.md` — features that need a backend or third-party service.
