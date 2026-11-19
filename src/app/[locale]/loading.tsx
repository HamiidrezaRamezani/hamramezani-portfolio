"use client";

import { useI18n } from "@/i18n/provider";

export default function Loading() {
  const { t } = useI18n();
  return (
    <div className="container-site py-32" aria-busy="true" role="status">
      <span className="sr-only">{t.common.loading}</span>
      <div className="h-3 w-24 animate-pulse rounded bg-graphite" />
      <div className="mt-8 h-16 w-3/4 max-w-2xl animate-pulse rounded bg-graphite" />
      <div className="mt-6 h-5 w-1/2 max-w-xl animate-pulse rounded bg-graphite/70" />
    </div>
  );
}
