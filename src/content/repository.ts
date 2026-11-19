import type { EntityKind, Locale, Profile, Project, SiteSettings } from "./types";

/**
 * The only surface UI/pages are allowed to depend on.
 * Implementations: providers/local (typed content in the repo) and providers/wordpress (REST API).
 * All methods are async so that a network-backed provider is a drop-in replacement.
 */
export interface ContentRepository {
  readonly name: string;

  getSettings(locale: Locale): Promise<SiteSettings>;
  getProfile(locale: Locale): Promise<Profile>;

  listProjects(locale: Locale): Promise<Project[]>;
  getProject(locale: Locale, slug: string): Promise<Project | null>;

  /**
   * Slug of the same entity in every locale where a translation exists.
   * Powers the language switcher ("go to the equivalent page") and hreflang.
   */
  getTranslations(kind: EntityKind, locale: Locale, slug: string): Promise<Partial<Record<Locale, string>>>;
}

export class ContentError extends Error {
  constructor(
    message: string,
    override readonly cause?: unknown,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ContentError";
  }
}
