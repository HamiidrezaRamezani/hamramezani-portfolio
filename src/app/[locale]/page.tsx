import type { Metadata } from "next";
import { getContent } from "@/content";
import { getMessages } from "@/i18n/messages";
import { getAlternatePaths } from "@/lib/alternates";
import { buildMetadata } from "@/lib/metadata";
import { publicFile, publicImage, publicImageSeries } from "@/lib/media";
import { withMedia } from "@/lib/project-media";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { About } from "@/components/home/About";
import { Approach } from "@/components/home/Approach";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { Interests } from "@/components/home/Interests";
import { Marquee } from "@/components/home/Marquee";
import { PointerGlow } from "@/components/home/PointerGlow";
import { ResumeSection } from "@/components/home/ResumeSection";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { ScrollSpy } from "@/components/layout/ScrollSpy";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const settings = await getContent().getSettings(locale);
  return buildMetadata({
    locale, title: `${settings.siteName} — ${settings.tagline}`, description: settings.description,
    path: "/", alternates: await getAlternatePaths(locale, "/"), absoluteTitle: true,
  });
}

export default async function HomePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const c = getContent();
  const [settings, profile, projects] = await Promise.all([c.getSettings(locale), c.getProfile(locale), c.listProjects(locale)]);
  const cvUrl = settings.cvUrl || publicFile("cv.pdf") || "";

  return (
    <>
      <Hero profile={profile} settings={settings} t={t} locale={locale} portrait={publicImage("portrait")} />
      <Marquee items={t.hero.marquee} />
      <About profile={profile} t={t} locale={locale} photos={publicImageSeries("about", 3)} />
      <Approach profile={profile} t={t} />
      <Services profile={profile} t={t} locale={locale} />
      <Work projects={projects.map(withMedia)} t={t} locale={locale} />
      <Interests profile={profile} locale={locale} />
      <ResumeSection profile={profile} t={t} locale={locale} cvUrl={cvUrl} />
      <ContactSection profile={profile} settings={settings} t={t} />
      <ScrollSpy />
      <PointerGlow />
    </>
  );
}
