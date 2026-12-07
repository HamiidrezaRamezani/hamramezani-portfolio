export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hamramezani.com").replace(/\/+$/, "");
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
export const IS_EXPORT = process.env.NEXT_OUTPUT === "export";

export const LOCALES = ["en", "fa"] as const;
export type Locale = (typeof LOCALES)[number];
export const DIR: Record<Locale, "ltr" | "rtl"> = { en: "ltr", fa: "rtl" };

export const isLocale = (v: string | undefined): v is Locale => !!v && (LOCALES as readonly string[]).includes(v);
export const localePath = (l: Locale) => `/${l}`;

/** Absolute public URL (trailing slash in export mode to match the generated files). */
export function absoluteUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const withSlash = IS_EXPORT && !p.endsWith("/") ? `${p}/` : p;
  return `${SITE_URL}${BASE_PATH}${withSlash}`;
}
/** For <a href> / <img src> that Next does not rewrite itself. */
export const withBasePath = (path: string) => `${BASE_PATH}${path}`;
