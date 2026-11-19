import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/content/types";

export { DEFAULT_LOCALE, LOCALES };
export type { Locale };

export type Direction = "ltr" | "rtl";

export const LOCALE_META: Record<Locale, { dir: Direction; htmlLang: string; ogLocale: string; label: string; short: string; intl: string }> = {
  en: { dir: "ltr", htmlLang: "en", ogLocale: "en_US", label: "English", short: "EN", intl: "en-GB" },
  fa: { dir: "rtl", htmlLang: "fa", ogLocale: "fa_IR", label: "فارسی", short: "فا", intl: "fa-IR" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export const dirOf = (locale: Locale): Direction => LOCALE_META[locale].dir;
export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "fa" : "en");
