# hamramezani.com — minimal & cute

One friendly page in English (`/en`) and Persian (`/fa`, right-to-left). Cream background, soft colourful cards.
Next.js + TypeScript + Tailwind, exported as plain static files (works on any host, including PHP-only WordPress hosting).

## The three things you edit

| What | File |
|---|---|
| All the words (EN + FA) | `src/content/index.ts` — cards marked `draft: true` show a small "draft" tag; remove it once you've checked the text |
| Social / contact links | `src/config/contacts.ts` — Instagram, YouTube, website, X, LinkedIn, Telegram, WhatsApp, GitHub, email. Empty = soft "soon" bubble |
| CV (EN + FA) | `src/content/cv.ts` — then `npm run build:export`, `python3 scripts/make-cv-pdf.py`, `npm run build:export` again to refresh the PDFs in `public/cv/` |
| Photo | `public/images/portrait.jpg` and more (all names in `public/images/README.md`) |

Also replace `public/og.png` (share preview, 1200×630) and `public/icon.svg` if you like.

## Commands

```bash
npm install
npm run dev            # http://localhost:3000
npm run check          # typecheck + lint
npm run build:export   # static site in ./out, then verified
```

Upload the **contents of `out/`** to your host. After any edit, run `npm run build:export` again.
If the files live in a sub-folder, set `NEXT_PUBLIC_BASE_PATH=/folder` first; set `NEXT_PUBLIC_SITE_URL` to your domain.
`/` picks `/fa` or `/en` from the visitor's browser language.

## Notes

* Persian text is type-checked against the English structure, so the two languages can't drift apart.
* Animations are gentle (floating colour blobs, waving hand, cards popping in on scroll) and switch off for people who prefer reduced motion.
* Only facts you told me are written as facts; skills, "what I do" and "how I can help" are drafts to review; courses and shop say "soon".

## Publish with GitHub Pages (free, automatic)

1. Create a repository on GitHub and push this folder to the `main` branch.
2. Repository → **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` now builds and publishes the site (`.github/workflows/deploy.yml`).
4. The address is worked out automatically by the workflow:
   * repo named `<user>.github.io` → `https://<user>.github.io/`
   * any other repo (e.g. `hamramezani-portfolio`) → `https://<user>.github.io/<repo>/`
5. Later, with a custom domain: put the domain in a `public/CNAME` file, set it in Settings → Pages, and change the workflow to `NEXT_PUBLIC_SITE_URL=https://yourdomain` with an empty base path.

Note: GitHub Pages on a **private** repo needs a paid GitHub plan; on the free plan make the repo public.
