import type { Profile, SiteSettings } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { ContactForm } from "@/components/features/ContactForm";
import { IsoScene } from "@/components/art/IsoScene";
import { getTransport } from "@/lib/contact";
import { Channels } from "./Channels";
import { Section } from "./Section";

export function ContactSection({ profile, settings, t, asPage }: { profile: Profile; settings: SiteSettings; t: Messages; asPage?: boolean }) {
  const c = profile.contact;
  const Title = asPage ? "h1" : "h2";
  // The form only appears when it can really deliver: an email address (mailto) or a configured endpoint.
  const formEnabled = getTransport({ mode: process.env.NEXT_PUBLIC_CONTACT_MODE, endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT, email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || settings.email }).mode !== "none";
  return (
    <Section id="contact" className={asPage ? "!border-t-0 !pt-8" : undefined}>
      <div className="container-site">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className={formEnabled ? "lg:col-span-6" : "lg:col-span-7"}>
            <p className="eyebrow mb-5 flex items-center gap-4"><span aria-hidden="true" className="h-px w-10 bg-accent" />{c.eyebrow}</p>
            <Title id="contact-title" className="display-lg">{c.title}</Title>
            <p className="lead mt-6 max-w-lg">{c.lead}</p>

            <h3 className="eyebrow mb-5 mt-14">{t.contact.channels}</h3>
            <Channels settings={settings} t={t} />

            <h3 className="eyebrow mb-5 mt-14">{t.contact.topicsTitle}</h3>
            <ul className="divide-y divide-line border-y border-line">
              {c.topics.map((x) => <li key={x} className="py-3.5 text-[1rem] text-ice/85">{x}</li>)}
            </ul>
          </div>

          {formEnabled ? (
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-[4px] border border-line bg-ink/50 p-6 md:p-9 lg:sticky lg:top-28">
                <h3 className="display-md mb-8">{t.contact.formTitle}</h3>
                <ContactForm email={settings.email} />
              </div>
            </div>
          ) : (
            <div aria-hidden="true" className="hidden lg:col-span-4 lg:col-start-9 lg:block">
              <div className="sticky top-28 opacity-80"><IsoScene seed={31} n={5} tile={46} maxHeight={4} ornate={false} className="h-auto w-full" /></div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
