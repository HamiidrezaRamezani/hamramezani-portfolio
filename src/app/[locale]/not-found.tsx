"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/provider";
import { localizePath } from "@/i18n/routes";
import { ButtonLink } from "@/components/ui/Button";
import { IsoScene } from "@/components/art/IsoScene";

export default function LocaleNotFound() {
  const { t, locale } = useI18n();
  return (
    <section className="grid-lines relative overflow-hidden py-24 md:py-32">
      <div className="container-site grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="num display-xl text-accent/80" aria-hidden="true">{t.notFound.code}</p>
          <h1 className="display-lg mt-4">{t.notFound.title}</h1>
          <p className="lead mt-6 max-w-lg">{t.notFound.text}</p>
          <div className="mt-10"><ButtonLink href={localizePath(locale, "/")}>{t.notFound.home}</ButtonLink></div>
          <p className="sr-only"><Link href={localizePath(locale, "/")}>{t.common.home}</Link></p>
        </div>
        <div className="md:col-span-5"><IsoScene seed={404} n={5} tile={46} maxHeight={3} ornate={false} className="opacity-80" /></div>
      </div>
    </section>
  );
}
