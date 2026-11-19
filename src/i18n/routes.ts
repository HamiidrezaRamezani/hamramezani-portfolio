import { LOCALES, isLocale, type Locale } from "./config";

export type AlternatesMap = Record<string, Partial<Record<Locale, string>>>;

/** Static routes that exist in every locale. Keys double as nav ids. */
export const STATIC_ROUTES = ["", "work", "resume", "contact"] as const;
export type StaticRoute = (typeof STATIC_ROUTES)[number];

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";

/** localizePath("fa", "/about") → "/fa/about"; localizePath("en", "/") → "/en" */
export function localizePath(locale: Locale, path = "/"): string {
  const p = clean(path.startsWith("/") ? path : `/${path}`);
  return p === "/" ? `/${locale}` : `/${locale}${p}`;
}

export function splitLocale(pathname: string): { locale: Locale | null; rest: string } {
  const p = clean(pathname);
  const [, first = "", ...tail] = p.split("/");
  if (isLocale(first)) return { locale: first, rest: tail.length ? `/${tail.join("/")}` : "/" };
  return { locale: null, rest: p };
}

/**
 * Where should the language switcher go?
 *  1. the equivalent entity page when a translation exists (via `alternates`),
 *  2. the section index when the entity has no translation,
 *  3. the same path under the other locale for static pages.
 */
export function switchLocalePath(pathname: string, target: Locale, alternates: AlternatesMap = {}): string {
  const key = clean(pathname);
  const { locale, rest } = splitLocale(key);
  if (!locale) return localizePath(target, "/");
  const entry = alternates[key];
  if (entry) {
    const hit = entry[target];
    if (hit) return hit;
    const section = rest.split("/").filter(Boolean)[0];
    return localizePath(target, section ? `/${section}` : "/");
  }
  return localizePath(target, rest);
}

export function allLocalizedPaths(path: string): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, localizePath(l, path)])) as Record<Locale, string>;
}
