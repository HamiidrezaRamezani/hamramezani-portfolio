"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_META } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routes";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/cn";

/** Links (not buttons): crawlable, middle-click friendly, and they land on the equivalent page when it exists. */
export function LanguageSwitcher({ className, showLabels = false }: { className?: string; showLabels?: boolean }) {
  const { locale, t, alternates } = useI18n();
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <nav aria-label={t.a11y.language} className={cn("flex items-center gap-2", className)}>
      <Globe aria-hidden="true" size={16} strokeWidth={1.4} className="hidden text-slate sm:block" />
      <ul className="flex rounded-[3px] border border-line-strong p-0.5">
        {LOCALES.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                href={switchLocalePath(pathname, l, alternates)}
                hrefLang={LOCALE_META[l].htmlLang}
                lang={LOCALE_META[l].htmlLang}
                aria-current={active ? "true" : undefined}
                title={`${t.lang.switchTo}: ${LOCALE_META[l].label}`}
                className={cn(
                  "flex h-8 min-w-9 items-center justify-center rounded-[2px] px-2.5 text-[0.8rem] font-semibold transition-colors",
                  active ? "bg-ice text-obsidian" : "text-ice/70 hover:text-ice",
                )}
              >
                <span className={showLabels ? "" : "lg:hidden"}>{LOCALE_META[l].short}</span>
                {!showLabels && <span className="hidden lg:inline">{LOCALE_META[l].label}</span>}
                {showLabels && <span className="sr-only">{LOCALE_META[l].label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
