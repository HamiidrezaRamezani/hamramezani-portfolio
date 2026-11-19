import { ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

function hostOf(url: string): string {
  try { return new URL(url).host.replace(/^www\./, ""); } catch { return url; }
}

/** Every channel, large and tappable. Channels without a URL show a muted "not added yet" state instead of a dead link. */
export function Channels({ settings, t }: { settings: SiteSettings; t: Messages }) {
  const rows: Array<{ key: string; platform: Parameters<typeof SocialIcon>[0]["platform"]; label: string; url: string; display?: string }> = [
    { key: "email", platform: "email", label: t.contact.emailLabel, url: settings.email ? `mailto:${settings.email}` : "", display: settings.email },
    ...settings.socials.map((s) => ({ key: s.platform, platform: s.platform, label: s.label, url: s.url })),
  ];
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {rows.map((r) => {
        const live = Boolean(r.url);
        const inner = (
          <>
            <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full border", live ? "border-line-strong text-accent" : "border-line text-slate/60")}>
              <SocialIcon platform={r.platform} size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[1rem] text-ice">{r.label}</span>
              <span dir={r.display ? "ltr" : undefined} className="block truncate text-[0.8rem] text-slate">{live ? r.display ?? hostOf(r.url) : t.contact.notAdded}</span>
            </span>
            {live && <ArrowUpRight aria-hidden="true" size={18} className="flip-rtl shrink-0 text-slate transition-colors group-hover:text-accent" />}
          </>
        );
        return (
          <li key={r.key}>
            {live ? (
              <a href={r.url} {...(r.platform === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="group flex items-center gap-4 rounded-[4px] border border-line bg-ink/40 p-4 transition-colors hover:border-accent">
                {inner}
                {r.platform !== "email" && <span className="sr-only">({t.a11y.external})</span>}
              </a>
            ) : (
              <div className="flex items-center gap-4 rounded-[4px] border border-dashed border-line p-4 opacity-70">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
