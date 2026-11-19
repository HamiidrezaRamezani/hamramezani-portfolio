# Deployment

**Next.js does not run on PHP-only WordPress hosting.** There is no Node runtime there. The options:

| Mode | Command | Needs Node on server? | Notes |
|---|---|---|---|
| Node server | `npm run build && npm start` | Yes | Full feature set, ISR with WordPress (`WORDPRESS_REVALIDATE_SECONDS`). Vercel, Fly, a VPS, etc. |
| **Static export** | `npm run build:export` → `./out` | **No** | Upload `out/` to any static/PHP host. Content is fetched at *build* time. |

## Static export (PHP-only / shared hosting)

1. Set env vars (`NEXT_PUBLIC_SITE_URL`, content provider, …) and run `npm run build:export`.
2. `scripts/verify-export.mjs` checks `html lang/dir`, canonical + hreflang, `404.html`, sitemap and robots.
3. Upload the contents of `out/` to the web root (or a sub-directory — set `NEXT_PUBLIC_BASE_PATH=/sub` first).
4. Root `/` is a static page that picks `/fa` or `/en` from the browser language (inline script, 1 s meta-refresh fallback to `/en`). If you can, add a server-level redirect instead
   (Apache `.htaccess`: `RedirectMatch 302 ^/$ /en/`), optionally by `Accept-Language`.
5. Use `404.html` as the host's error document (`ErrorDocument 404 /404.html`).
6. Pages use trailing slashes (`/en/work/`), which map to `work/index.html` on every static host.

What works in the export: all pages, scroll animations, language switching, mailto/endpoint contact form. What does **not**: anything server-side — see `BACKEND-NEEDS.md`.

## Keeping WordPress content fresh with a static export

Content is baked in at build time, so publishing in WordPress must trigger a rebuild: a webhook plugin (e.g. WP Webhooks)
calling a GitHub Actions `workflow_dispatch`, Netlify/Cloudflare build hook, or a scheduled CI job; then upload `out/`
(rsync/FTP/SFTP step in CI).

## Node-only features

Only ISR/on-demand revalidation depends on a Node server. Nothing in the UI requires it.
