import { CONTACTS } from "@/config/contacts";
import type { ContentRepository } from "../../repository";
import type { EntityKind, Locale, Profile, Project, SiteSettings, SocialLink, SocialPlatform } from "../../types";
import { LOCALES } from "../../types";
import type { LocaleDataset } from "./dataset";
import { en } from "./en";
import { fa } from "./fa";

const datasets: Record<Locale, LocaleDataset> = { en, fa };

/** Channels shown on the site, in display order. A key removed from CONTACTS.ts disappears; "" shows "not added yet". */
const PLATFORMS: SocialPlatform[] = ["linkedin", "youtube", "instagram", "whatsapp", "telegram", "github"];

function socials(labels: Record<SocialPlatform, string>): SocialLink[] {
  return PLATFORMS.filter((p) => p in CONTACTS).map((platform) => ({ platform, label: labels[platform], url: CONTACTS[platform] ?? "" }));
}

export class LocalContentRepository implements ContentRepository {
  readonly name = "local";

  private ds(locale: Locale): LocaleDataset {
    return datasets[locale];
  }

  async getSettings(locale: Locale): Promise<SiteSettings> {
    const { socialLabels, ...rest } = this.ds(locale).settings;
    return { locale, ...rest, email: CONTACTS.email, socials: socials(socialLabels), cvUrl: "" };
  }

  async getProfile(locale: Locale): Promise<Profile> {
    return { locale, ...this.ds(locale).profile };
  }

  async listProjects(locale: Locale): Promise<Project[]> {
    return [...this.ds(locale).projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  async getProject(locale: Locale, slug: string) {
    return this.ds(locale).projects.find((p) => p.slug === slug) ?? null;
  }

  async getTranslations(_kind: EntityKind, locale: Locale, slug: string) {
    const source = this.ds(locale).projects.find((i) => i.slug === slug);
    const out: Partial<Record<Locale, string>> = {};
    if (!source) return out;
    for (const l of LOCALES) {
      const match = this.ds(l).projects.find((i) => i.translationKey === source.translationKey);
      if (match) out[l] = match.slug;
    }
    return out;
  }
}
