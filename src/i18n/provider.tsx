"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "./config";
import { dirOf, type Direction } from "./config";
import type { AlternatesMap } from "./routes";
import type { Messages } from "./messages";

interface I18nValue { locale: Locale; dir: Direction; t: Messages; alternates: AlternatesMap }
const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale, messages, alternates, children,
}: { locale: Locale; messages: Messages; alternates: AlternatesMap; children: ReactNode }) {
  const value = useMemo<I18nValue>(() => ({ locale, dir: dirOf(locale), t: messages, alternates }), [locale, messages, alternates]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
