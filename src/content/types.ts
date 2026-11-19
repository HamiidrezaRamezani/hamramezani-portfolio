/**
 * Typed content models.
 *
 * Rules:
 *  - UI components never import from a provider; they receive these types.
 *  - Projects carry `locale` and a `translationKey` shared by all of their translations.
 *    That key is what powers the language switcher ("equivalent page") and hreflang.
 *  - `sample: true` marks editable placeholder copy; the UI shows a visible "Sample" marker.
 *
 * WordPress mapping notes live in docs/WORDPRESS.md.
 */

export const LOCALES = ["en", "fa"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export interface MediaImage {
  /** URL or /public path. Missing → the UI renders a designed placeholder (or generated art for projects). */
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  /** Seed for generated artwork when `src` is empty. */
  artSeed?: number;
}

/* ───────────── Rich body (project pages) ───────────── */

export type ContentBlock =
  | { type: "heading"; level: 2 | 3; text: string; id?: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  /** Raw HTML coming from a CMS (WordPress). Must be sanitized by the adapter. */
  | { type: "html"; html: string };

/* ───────────── Site settings ───────────── */

export type SocialPlatform = "linkedin" | "youtube" | "instagram" | "whatsapp" | "telegram" | "github";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Empty string = not configured yet (the UI shows a muted "not added" state instead of a dead link). */
  url: string;
}

export interface SiteSettings {
  locale: Locale;
  siteName: string;
  tagline: string;
  description: string;
  email: string;
  socials: SocialLink[];
  /** Public URL of the downloadable CV (PDF). Empty = no download button. */
  cvUrl: string;
}

/* ───────────── Profile (all one-page portfolio copy) ───────────── */

export interface ResumeItem {
  period: string;
  title: string;
  org?: string;
  text?: string;
  sample?: boolean;
}

export interface ProfileCard { icon: string; title: string; text: string }

export interface Profile {
  locale: Locale;
  hero: { eyebrow: string; line1: string; line2: string; intro: string; roles: string[] };
  about: { eyebrow: string; title: string; paragraphs: string[]; facts: Array<{ label: string; value: string }>; sample?: boolean };
  approach: { eyebrow: string; title: string; lead: string; steps: ProfileCard[]; sample?: boolean };
  services: { eyebrow: string; title: string; lead: string; items: ProfileCard[]; closing: string; sample?: boolean };
  skills: { eyebrow: string; title: string; groups: Array<{ title: string; items: string[] }>; sample?: boolean };
  interests: { eyebrow: string; title: string; lead: string; items: ProfileCard[] };
  resume: {
    eyebrow: string; title: string; lead: string; summary: string;
    experience: ResumeItem[]; education: ResumeItem[]; goals: string[]; sample?: boolean;
  };
  contact: { eyebrow: string; title: string; lead: string; topics: string[] };
}

/* ───────────── Projects ───────────── */

export type ProjectGroup = "work" | "personal";
export type ProjectStatus = "live" | "in-progress" | "concept";

export interface ProjectLink { label: string; url: string }

export interface Project {
  locale: Locale;
  slug: string;
  translationKey: string;
  title: string;
  tagline: string;
  summary: string;
  /** "work" = client / professional samples, "personal" = own projects. */
  group: ProjectGroup;
  /** Short type label, e.g. "Android game". */
  kind: string;
  status: ProjectStatus;
  year?: string;
  role?: string;
  stack: string[];
  highlights: string[];
  links: ProjectLink[];
  body: ContentBlock[];
  /** Cover/gallery are resolved from /public/images by convention; these are only the alt texts + art seed. */
  cover: MediaImage;
  gallery: MediaImage[];
  featured?: boolean;
  sample?: boolean;
}

export type EntityKind = "project";
