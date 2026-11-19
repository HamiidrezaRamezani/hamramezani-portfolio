"use client";

import { useI18n } from "@/i18n/provider";

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  return (
    <section className="container-site py-32" role="alert">
      <h1 className="display-lg">{t.error.title}</h1>
      <p className="lead mt-5 max-w-lg">{t.error.text}</p>
      <button type="button" onClick={reset} className="mt-10 h-12 rounded-[3px] bg-ice px-6 font-medium text-obsidian transition-colors hover:bg-accent">
        {t.error.retry}
      </button>
    </section>
  );
}
