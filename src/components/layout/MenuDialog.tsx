"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { localizePath } from "@/i18n/routes";
import { NAV_ITEMS } from "@/lib/nav";
import { formatIndex } from "@/i18n/format";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

export function MenuDialog({ open, onClose, siteName }: { open: boolean; onClose: () => void; siteName: string }) {
  const { locale, t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname() ?? "";
  const home = localizePath(locale, "/");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => { onClose(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <dialog ref={ref} className="layer menu-layer" aria-label={t.nav.menu} onClose={onClose}>
      <div className="layer-panel h-full overflow-y-auto bg-obsidian">
        <div className="grid-lines min-h-full">
          <div className="container-site flex h-16 items-center justify-between md:h-20">
            <Wordmark name={siteName} href={home} onClick={onClose} />
            <button type="button" onClick={onClose} className="flex h-10 items-center gap-2.5 rounded-[3px] border border-line-strong px-4 text-[0.9rem] text-ice transition-colors hover:border-accent hover:text-accent">
              {t.nav.closeMenu}
              <X aria-hidden="true" size={18} strokeWidth={1.4} />
            </button>
          </div>

          <nav aria-label={t.nav.primary} className="container-site pt-6 pb-10 md:pt-12">
            <ol className="grid gap-x-16 md:grid-cols-2">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id} className="border-b border-line">
                  <Link href={`${home}#${item.id}`} onClick={onClose} className="group flex items-baseline gap-5 py-5 md:gap-7 md:py-6">
                    <span className="num w-7 shrink-0 text-[0.8rem] text-accent">{formatIndex(i + 1, locale)}</span>
                    <span className="display-md flex-1 transition-colors group-hover:text-accent">{item.label(t)}</span>
                    <ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.3} className="flip-rtl self-center text-slate opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="container-site flex flex-wrap items-center justify-between gap-4 pb-12">
            <LanguageSwitcher showLabels />
          </div>
        </div>
      </div>
    </dialog>
  );
}
