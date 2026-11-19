import type { Metadata } from "next";
import { getContent } from "@/content";
import { getMessages } from "@/i18n/messages";
import { getAlternatePaths } from "@/lib/alternates";
import { buildMetadata } from "@/lib/metadata";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { ContactSection } from "@/components/home/ContactSection";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const profile = await getContent().getProfile(locale);
  return buildMetadata({ locale, title: getMessages(locale).contact.pageTitle, description: profile.contact.lead, path: "/contact", alternates: await getAlternatePaths(locale, "/contact") });
}

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const t = getMessages(locale);
  const c = getContent();
  const [profile, settings] = await Promise.all([c.getProfile(locale), c.getSettings(locale)]);
  return <div className="pt-8 md:pt-14"><ContactSection profile={profile} settings={settings} t={t} asPage /></div>;
}
