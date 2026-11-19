import "server-only";
import { cache } from "react";
import { getContent } from "@/content";
import { LOCALES, type Locale } from "@/content/types";
import { localizePath, STATIC_ROUTES, type AlternatesMap } from "@/i18n/routes";

/**
 * Cross-locale map for project pages, built from translationKey grouping.
 * Only list endpoints are used, so it stays cheap for a network-backed provider as well.
 */
export const getAlternatesMap = cache(async (): Promise<AlternatesMap> => {
  const c = getContent();
  const lists = await Promise.all(LOCALES.map(async (l) => [l, await c.listProjects(l)] as const));
  const byLocale = Object.fromEntries(lists) as Record<Locale, Awaited<ReturnType<typeof c.listProjects>>>;

  const map: AlternatesMap = {};
  for (const locale of LOCALES) {
    for (const item of byLocale[locale]) {
      const entry: Partial<Record<Locale, string>> = {};
      for (const other of LOCALES) {
        const match = byLocale[other].find((x) => x.translationKey === item.translationKey);
        if (match) entry[other] = localizePath(other, `/work/${match.slug}`);
      }
      map[localizePath(locale, `/work/${item.slug}`)] = entry;
    }
  }
  return map;
});

/** All locale URLs for a path: static pages exist everywhere, project pages only where translated. */
export async function getAlternatePaths(locale: Locale, path: string): Promise<Partial<Record<Locale, string>>> {
  const current = localizePath(locale, path);
  const map = await getAlternatesMap();
  if (map[current]) return map[current];
  const parts = path.split("/").filter(Boolean);
  const isStatic = (STATIC_ROUTES as readonly string[]).includes(parts[0] ?? "") && parts.length <= 1;
  if (!isStatic) return { [locale]: current };
  return Object.fromEntries(LOCALES.map((l) => [l, localizePath(l, path)]));
}
