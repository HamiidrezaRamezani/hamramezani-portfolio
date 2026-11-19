# Features that need a backend or third party

| Feature | Status | What it needs |
|---|---|---|
| Contact form delivery | Form is hidden unless an email (→ `mailto`) or endpoint is configured; contact channel tiles always work | Pick one: `mailto` (no backend), `endpoint` (Formspree/Getform/WordPress REST route/serverless), or implement `ContactTransport` in `src/lib/contact.ts`. Add spam protection (the form has a honeypot only) on the receiving side. |
| Real CMS content | Local content (with Draft badges) by default | A WordPress install with REST + CPTs (`docs/WORDPRESS.md`). |
| Publish-triggered updates (static) | Not included | A rebuild webhook / CI job (`docs/DEPLOYMENT.md`). |
| Open Graph image | Generic placeholder `public/og.png` | Real artwork; per-page OG images would need build-time generation. |
| Newsletter / comments / analytics | Not included (no fake UI) | A third-party service. |
| Persian (Jalali) dates | Opt-in via `NEXT_PUBLIC_FA_CALENDAR=persian` | Nothing. |
