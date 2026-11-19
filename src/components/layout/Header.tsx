"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { localizePath } from "@/i18n/routes";
import { NAV_ITEMS, PRIMARY_IDS } from "@/lib/nav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MenuDialog } from "./MenuDialog";
import { Wordmark } from "./Wordmark";

export function Header({ siteName }: { siteName: string }) {
  const { locale, t } = useI18n();
  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);
  const home = localizePath(locale, "/");
  const primary = NAV_ITEMS.filter((n) => PRIMARY_IDS.includes(n.id));

  return (
    <header role="banner" className="sticky top-0 z-40 border-b border-line bg-obsidian/70 backdrop-blur-xl">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-20">
        <Wordmark name={siteName} href={home} />

        <nav aria-label={t.nav.primary} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {primary.map((item) => (
              <li key={item.id}>
                <Link
                  href={`${home}#${item.id}`}
                  data-nav={item.id}
                  className="relative py-2 text-[0.92rem] text-ice/65 transition-colors hover:text-ice after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-[var(--o,left)] after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 rtl:[--o:right]"
                >
                  {item.label(t)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMenu(true)}
            className="flex h-10 items-center gap-2.5 rounded-[3px] border border-line-strong px-3.5 text-[0.9rem] text-ice transition-colors hover:border-accent hover:text-accent sm:px-4"
            aria-haspopup="dialog"
          >
            <span className="hidden sm:inline">{t.nav.menu}</span>
            <Menu aria-hidden="true" size={18} strokeWidth={1.5} />
            <span className="sr-only sm:hidden">{t.nav.menu}</span>
          </button>
        </div>
      </div>

      <MenuDialog open={menu} onClose={closeMenu} siteName={siteName} />
    </header>
  );
}
