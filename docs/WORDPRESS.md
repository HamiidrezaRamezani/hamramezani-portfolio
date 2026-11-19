# WordPress (headless) guide

Set `CONTENT_PROVIDER=wordpress` and `WORDPRESS_API_URL=https://cms.example.com/wp-json`. For private content create an
**Application Password** and set `WORDPRESS_AUTH_USER` / `WORDPRESS_AUTH_PASSWORD` (server-side only).

> The adapter is unit-tested for mapping/sanitising but **has not been run against a live WordPress** in this build
> environment. Expect to adjust field names on first connection (all mapping lives in `src/content/providers/wordpress/mappers.ts`).

## Content model

| Site entity | WordPress | REST base |
|---|---|---|
| Project (work or personal) | CPT `project` | `/wp/v2/project` |
| Site settings (name, email, socials, `cvUrl`) | custom route | `/hamramezani/v1/settings` |
| Profile (hero, about, approach, services, skills, interests, résumé, contact copy) | custom route | `/hamramezani/v1/profile` |

Register each CPT with `show_in_rest => true` (and a `rest_base` matching the table). Extra fields (group `work|personal`, kind, status, stack, highlights, links, gallery) are read from **ACF / meta exposed under `acf`**; see the mapper for exact keys.

## Languages

* **Polylang** (default, `WORDPRESS_I18N_PLUGIN=polylang`): expose `lang` and `translations` on REST (Polylang Pro, or a tiny
  snippet). The adapter requests `?lang=en|fa` and groups translations into one `translationKey`.
* **WPML**: set `WORDPRESS_I18N_PLUGIN=wpml`. **No plugin**: `none` (single language only).
* Slugs may differ per language; the language switcher uses `translationKey` to find the equivalent page.

## Settings and profile endpoints

`/hamramezani/v1/settings?lang=xx` returns `siteName`, `tagline`, `description`, `email`, `cvUrl` and `socials[]`
(`platform` ∈ linkedin|youtube|instagram|whatsapp|telegram|github, `label`, `url`; empty url = not added).

`/hamramezani/v1/profile?lang=xx` returns the `Profile` shape from `src/content/types.ts` (hero, about, approach, services,
skills, interests, resume, contact). Because it is one JSON document, a simple option is an ACF options page serialised by a
few lines of PHP with `register_rest_route`. **Both routes are required** — there is no fallback, so a missing route fails the
build with a clear `ContentError`.

## Sanitising

Rendered HTML passes through a conservative regex cleaner (`sanitize.ts`). That is defence-in-depth for *trusted editors*.
If untrusted users can publish, swap in `sanitize-html` or DOMPurify.

## Rebuilds

See `DEPLOYMENT.md` — static export needs a rebuild hook on publish; Node deployments use ISR.
