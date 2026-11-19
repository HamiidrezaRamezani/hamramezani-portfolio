import { ContentError } from "../../repository";
import type {
  Locale, MediaImage, Profile, Project, ProjectGroup, ProjectStatus, SiteSettings, SocialLink, SocialPlatform,
} from "../../types";
import type { WpJson } from "./client";
import { decodeText, htmlToBlocks } from "./sanitize";

/* ───── safe readers (WordPress JSON is `unknown` until proven otherwise) ───── */
const rec = (v: unknown): WpJson => (v && typeof v === "object" && !Array.isArray(v) ? (v as WpJson) : {});
const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : fallback);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strs = (v: unknown): string[] => arr(v).map((x) => str(x)).filter(Boolean);
const bool = (v: unknown): boolean => v === true || v === "1" || v === 1 || v === "true";
const rendered = (v: unknown): string => str(rec(v).rendered);
const acf = (p: WpJson): WpJson => rec(p.acf);

/** Polylang exposes `translations: { en: 12, fa: 34 }` on translatable post types. */
export function translationKeyOf(p: WpJson): string {
  const ids = Object.values(rec(p.translations)).map(Number).filter(Number.isFinite);
  const id = ids.length ? Math.min(...ids) : Number(p.id);
  return `wp-${Number.isFinite(id) ? id : str(p.slug)}`;
}

function featuredImage(p: WpJson): MediaImage | undefined {
  const m = rec(arr(rec(p._embedded)["wp:featuredmedia"])[0]);
  const src = str(m.source_url);
  if (!src) return undefined;
  const d = rec(m.media_details);
  return { src, alt: str(m.alt_text) || decodeText(rendered(p.title)), width: Number(d.width) || undefined, height: Number(d.height) || undefined };
}

function galleryFromAcf(v: unknown): MediaImage[] {
  return arr(v).map(rec).map((i) => ({
    src: str(i.url) || str(i.source_url),
    alt: str(i.alt) || str(i.title),
    caption: str(i.caption) || undefined,
    width: Number(i.width) || undefined,
    height: Number(i.height) || undefined,
  })).filter((i) => i.src);
}

const GROUPS: ProjectGroup[] = ["work", "personal"];
const STATUSES: ProjectStatus[] = ["live", "in-progress", "concept"];

/** CPT `project`. ACF fields: group, kind, status, year, role, stack (comma list), highlights (one per line), links (repeater label/url), gallery, featured. */
export function mapProject(p: WpJson, locale: Locale): Project {
  const a = acf(p);
  const title = decodeText(rendered(p.title));
  const group = str(a.group) as ProjectGroup;
  const status = str(a.status) as ProjectStatus;
  const listOf = (v: unknown): string[] => (Array.isArray(v) ? strs(v) : str(v).split(/[\n,]/).map((s) => s.trim()).filter(Boolean));
  return {
    locale,
    slug: str(p.slug),
    translationKey: translationKeyOf(p),
    title,
    tagline: str(a.tagline) || decodeText(rendered(p.excerpt)),
    summary: decodeText(rendered(p.excerpt)),
    group: GROUPS.includes(group) ? group : "personal",
    kind: str(a.kind),
    status: STATUSES.includes(status) ? status : "live",
    year: str(a.year) || undefined,
    role: str(a.role) || undefined,
    stack: listOf(a.stack),
    highlights: listOf(a.highlights),
    links: arr(a.links).map(rec).map((l) => ({ label: str(l.label), url: str(l.url) })).filter((l) => l.url),
    body: htmlToBlocks(rendered(p.content)),
    cover: featuredImage(p) ?? { alt: title, artSeed: Number(p.id) || 1 },
    gallery: galleryFromAcf(a.gallery),
    featured: bool(a.featured),
    sample: false,
  };
}

const PLATFORMS: SocialPlatform[] = ["linkedin", "youtube", "instagram", "whatsapp", "telegram", "github"];

/** Custom route /hamramezani/v1/settings → SiteSettings. Unknown platforms are dropped; every known one is kept (empty url = "not added yet"). */
export function mapSettings(raw: unknown, locale: Locale): SiteSettings {
  const s = rec(raw);
  const given = new Map(arr(s.socials).map(rec).map((x) => [str(x.platform), x] as const));
  const socials: SocialLink[] = PLATFORMS.filter((p) => given.has(p)).map((platform) => {
    const x = rec(given.get(platform));
    return { platform, label: str(x.label, platform), url: str(x.url) };
  });
  return {
    locale,
    siteName: str(s.siteName), tagline: str(s.tagline), description: str(s.description),
    email: str(s.email), socials, cvUrl: str(s.cvUrl),
  };
}

const PROFILE_SECTIONS = ["hero", "about", "approach", "services", "skills", "interests", "resume", "contact"] as const;

/**
 * Custom route /hamramezani/v1/profile?lang=xx must return the `Profile` shape (see types.ts / docs/WORDPRESS.md).
 * Only the top-level structure is verified here, with a clear error so a wrong payload fails the build loudly.
 */
export function mapProfile(raw: unknown, locale: Locale): Profile {
  const p = rec(raw);
  for (const key of PROFILE_SECTIONS) {
    if (!p[key] || typeof p[key] !== "object") throw new ContentError(`WordPress profile payload is missing the "${key}" section.`);
  }
  return { ...(p as unknown as Omit<Profile, "locale">), locale };
}
