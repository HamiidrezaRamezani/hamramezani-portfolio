import type { ContentRepository } from "../../repository";
import type { EntityKind, Locale, Profile, Project, SiteSettings } from "../../types";
import { LOCALES } from "../../types";
import { WordPressClient } from "./client";
import { readWordPressConfig, type WordPressConfig } from "./config";
import { mapProfile, mapProject, mapSettings } from "./mappers";

/**
 * WordPress REST adapter.
 *
 * Expected CMS structure (see docs/WORDPRESS.md):
 *   CPT project                                   → Project (ACF fields for group, kind, status, stack, links, gallery…)
 *   custom route /hamramezani/v1/settings?lang=xx → SiteSettings (name, tagline, email, social links, CV url)
 *   custom route /hamramezani/v1/profile?lang=xx  → Profile (all one-page portfolio copy)
 *   Polylang or WPML for translations (`lang` query param + `translations` field)
 *
 * REST bases are overridable through the constructor so a different naming scheme needs no code change.
 */
export interface WordPressRestBases { projects: string; settings: string; profile: string }

export const DEFAULT_REST_BASES: WordPressRestBases = {
  projects: "/wp/v2/project",
  settings: "/hamramezani/v1/settings",
  profile: "/hamramezani/v1/profile",
};

export class WordPressContentRepository implements ContentRepository {
  readonly name = "wordpress";
  private readonly client: WordPressClient;

  constructor(
    cfg: WordPressConfig = readWordPressConfig(),
    private readonly bases: WordPressRestBases = DEFAULT_REST_BASES,
  ) {
    this.client = new WordPressClient(cfg);
  }

  async getSettings(locale: Locale): Promise<SiteSettings> {
    return mapSettings(await this.client.custom<unknown>(this.bases.settings, locale), locale);
  }

  async getProfile(locale: Locale): Promise<Profile> {
    return mapProfile(await this.client.custom<unknown>(this.bases.profile, locale), locale);
  }

  async listProjects(locale: Locale): Promise<Project[]> {
    const items = (await this.client.list(this.bases.projects, locale)).map((p) => mapProject(p, locale));
    return items.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  async getProject(locale: Locale, slug: string): Promise<Project | null> {
    const p = await this.client.bySlug(this.bases.projects, locale, slug);
    return p ? mapProject(p, locale) : null;
  }

  async getTranslations(_kind: EntityKind, locale: Locale, slug: string) {
    const out: Partial<Record<Locale, string>> = {};
    const source = await this.getProject(locale, slug);
    if (!source) return out;
    for (const l of LOCALES) {
      const match = (await this.listProjects(l)).find((p) => p.translationKey === source.translationKey);
      if (match) out[l] = match.slug;
    }
    return out;
  }
}
