import { ArrowDown } from "lucide-react";
import type { Locale, Profile, SiteSettings } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routes";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { IsoScene } from "@/components/art/IsoScene";
import { HeroVisual } from "./HeroVisual";
import { RoleRotator } from "./RoleRotator";

export function Hero({ profile, settings, t, locale, portrait }: { profile: Profile; settings: SiteSettings; t: Messages; locale: Locale; portrait?: string }) {
  const h = profile.hero;
  const initials = locale === "fa" ? "هـ ر" : "HR";
  return (
    <section id="top-section" aria-labelledby="hero-title" className="grid-lines relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 end-[-10%] h-[40rem] w-[40rem] rounded-full bg-accent-strong/10 blur-[120px]" />
      <div className="container-site relative grid items-center gap-10 py-12 md:min-h-[calc(100svh-5rem)] md:grid-cols-12 md:py-16 lg:gap-16">
        <div className="md:col-span-7">
          <p className="eyebrow hero-in mb-7 flex items-center gap-4" style={{ ["--i" as string]: 0 }}>
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {settings.siteName} · {h.eyebrow}
          </p>
          <h1 id="hero-title" className="display-xl hero-in" style={{ ["--i" as string]: 1 }}>
            <span className="block">{h.line1}</span>
            <span className="mt-1 block italic text-ice/50 [html[lang=fa]_&]:font-light [html[lang=fa]_&]:not-italic [html[lang=fa]_&]:text-ice/55">{h.line2}</span>
          </h1>
          <div className="hero-in mt-8" style={{ ["--i" as string]: 2 }}>
            <RoleRotator roles={h.roles} label={t.hero.rolesLabel} />
          </div>
          <p className="lead hero-in mt-6 max-w-xl" style={{ ["--i" as string]: 3 }}>{h.intro}</p>
          <div className="hero-in mt-10 flex flex-wrap items-center gap-4" style={{ ["--i" as string]: 4 }}>
            <ButtonLink href={`${localizePath(locale, "/")}#work`} className="w-full sm:w-auto">{t.hero.ctaWork}</ButtonLink>
            <ButtonLink href={`${localizePath(locale, "/")}#contact`} variant="ghost" className="w-full sm:w-auto">{t.hero.ctaContact}</ButtonLink>
          </div>
        </div>

        <div className="art-in relative md:col-span-5">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-10 -z-10 opacity-60 [mask-image:radial-gradient(closest-side,#000,transparent)]">
            <IsoScene seed={7} n={6} tile={44} maxHeight={5} ornate className="h-full w-full" />
          </div>
          <HeroVisual chips={t.hero.marquee.slice(0, 3)}>
            <PhotoFrame
              src={portrait}
              alt={t.hero.portraitAlt}
              ratio="aspect-[4/5]"
              priority
              initials={initials}
              placeholderLabel={t.common.photo}
              hint={t.hero.photoHint}
            />
          </HeroVisual>
        </div>
      </div>

      <a href={`${localizePath(locale, "/")}#about`} className="eyebrow absolute bottom-5 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 transition-colors hover:text-ice md:flex rtl:translate-x-1/2">
        {t.hero.scroll}
        <ArrowDown aria-hidden="true" size={16} className="animate-[drift_2.2s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}
