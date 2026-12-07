import Link from "next/link";
import { CONTACTS, HERO_KEYS, type ContactKey } from "@/config/contacts";
import { CONTENT, type Content, type Item, type LinkItem } from "@/content";
import { image } from "@/lib/media";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

const href = (k: ContactKey) => {
  const v = CONTACTS[k];
  if (!v) return null;
  return k === "email" ? `mailto:${v}` : v;
};

function Title({ c, ui, draft }: { c: { emoji: string; title: string }; ui: Content["ui"]; draft?: boolean }) {
  return (
    <h2 className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-bold leading-tight">
      <span aria-hidden="true" className="text-[1.6rem]">{c.emoji}</span>
      {c.title}
      {draft && <span className="tag font-normal" title={ui.draft}>{ui.draft}</span>}
    </h2>
  );
}

function Shell({ id, color, span, children }: { id?: string; color: string; span: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`card pop ${span}`} style={{ ["--c" as string]: `var(--color-${color})` }}>
      {children}
    </section>
  );
}

const Chips = ({ items, to }: { items: (string | Item)[]; to?: (i: Item) => string | null }) => (
  <ul className="flex flex-wrap gap-2.5">
    {items.map((i) => {
      const it: Item = typeof i === "string" ? { title: i, emoji: "" } : i;
      const h = to?.(it);
      const inner = (
        <>
          {it.emoji && <span aria-hidden="true">{it.emoji}</span>}
          {it.title}
          {it.text && <span className="sr-only"> — {it.text}</span>}
          {h && <span aria-hidden="true" className="text-sm opacity-60 rtl:-scale-x-100">→</span>}
        </>
      );
      return <li key={it.title}>{h ? <Link href={h} className="chip">{inner}</Link> : <span className="chip">{inner}</span>}</li>;
    })}
  </ul>
);

function Tiles({ items, to }: { items: Item[]; to: (i: Item) => string | null }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {items.map((i) => {
        const h = to(i);
        const inner = (
          <>
            <span aria-hidden="true" className="text-3xl">{i.emoji}</span>
            <p className="mt-2 font-bold leading-snug">{i.title}{h && <span aria-hidden="true" className="ms-1 opacity-60 rtl:inline-block rtl:-scale-x-100">→</span>}</p>
            {i.text && <p className="mt-1 text-[.95rem] leading-snug text-muted">{i.text}</p>}
          </>
        );
        const cls = "block h-full rounded-2xl border-2 border-ink/25 bg-black/20 p-4";
        return <li key={i.title}>{h ? <Link href={h} className={`${cls} transition-colors hover:bg-white/10`}>{inner}</Link> : <div className={cls}>{inner}</div>}</li>;
      })}
    </ul>
  );
}

function Rows({ items, ui, to }: { items: LinkItem[]; ui: Content["ui"]; to: (i: LinkItem) => string | null }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => {
        const inner = (
          <>
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink/40 bg-surface text-2xl">{i.emoji}</span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2 font-bold">{i.title}{i.badge && <span className="tag font-medium">{i.badge}</span>}</span>
              {i.text && <span className="block text-[.95rem] leading-snug text-muted">{i.text}</span>}
            </span>
            {(i.slug || i.href) && <span aria-hidden="true" className="text-xl rtl:-scale-x-100">→</span>}
          </>
        );
        const h = to(i);
        return (
          <li key={i.title}>
            {h ? (
              <Link href={h} aria-label={`${ui.open}: ${i.title}`} className="flex items-center gap-3 rounded-2xl p-1 transition-colors hover:bg-white/10">{inner}</Link>
            ) : i.href ? (
              <a href={i.href} target="_blank" rel="noopener noreferrer" aria-label={`${ui.open}: ${i.title}`} className="flex items-center gap-3 rounded-2xl p-1 transition-colors hover:bg-white/10">{inner}</a>
            ) : (
              <div className="flex items-center gap-3 p-1">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Page({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  const portrait = image("portrait");
  const to = (section: string) => (i: Item) => (i.slug ? `/${locale}/${section}/${i.slug}` : null);
  const other: Locale = locale === "en" ? "fa" : "en";

  return (
    <>
      <div aria-hidden="true">
        <i className="blob" style={{ width: 360, height: 360, background: "var(--color-butter)", top: "-80px", insetInlineEnd: "-60px" }} />
        <i className="blob" style={{ width: 300, height: 300, background: "var(--color-pink)", top: "45%", insetInlineStart: "-100px", animationDelay: "-6s" }} />
        <i className="blob" style={{ width: 340, height: 340, background: "var(--color-sky)", bottom: "-90px", insetInlineEnd: "10%", animationDelay: "-12s" }} />
      </div>

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-butter focus:text-night focus:px-4 focus:py-2">{c.ui.skip}</a>

      <header className="mx-auto flex max-w-4xl items-center justify-between px-5 pt-6">
        <span className="text-xl font-extrabold tracking-tight"><span aria-hidden="true" className="me-1.5 text-coral">✦</span>{locale === "en" ? "Ham" : "هام"}</span>
        <nav className="flex items-center gap-2">
        <a href="#connect" className="chip text-sm"><span aria-hidden="true">💌</span>{c.ui.connect}</a>
        <Link href={`/${other}`} hrefLang={other} lang={other} className="chip text-sm" title={c.ui.switchTo}>
          <span aria-hidden="true">🌍</span>{other === "fa" ? "فارسی" : "English"}
        </Link>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-4xl px-5 pb-16">
        {/* ── hero ── */}
        <section className="flex flex-col items-center pt-10 pb-12 text-center md:pt-14">
          <div className="rise relative" style={{ ["--d" as string]: ".05s" }}>
            <div className="avatar-spin grid h-36 w-36 place-items-center overflow-hidden rounded-full border-2 border-butter bg-butter text-night shadow-[var(--sx)_5px_0_var(--color-butter)] md:h-40 md:w-40">
              {portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={portrait} alt={c.hero.photoAlt} width={160} height={160} className="h-full w-full object-cover" />
              ) : (
                <span aria-hidden="true" className="text-6xl font-extrabold">H</span>
              )}
            </div>
            <span aria-hidden="true" className="wave absolute -bottom-1 -end-3 text-4xl">👋</span>
          </div>

          <h1 className="rise mt-7 text-5xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl" style={{ ["--d" as string]: ".15s" }}>
            <span className="block text-2xl font-semibold text-muted sm:text-3xl">{c.hero.hi}</span>
            <span className="relative inline-block">
              {c.hero.name}
              <svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-1 h-3 w-full text-coral"><path d="M3 9c40-8 90-8 194-1" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg>
            </span>
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-muted sm:text-xl" style={{ ["--d" as string]: ".25s" }}>{c.hero.tagline}</p>

          <ul className="rise mt-8 flex gap-3" style={{ ["--d" as string]: ".35s" }}>
            {HERO_KEYS.map((k) => {
              const h = href(k);
              const label = c.connect.labels[k] ?? k;
              return (
                <li key={k}>
                  {h ? (
                    <a href={h} target="_blank" rel="noopener noreferrer" className="btn-round" aria-label={label} title={label}><Icon name={k} /></a>
                  ) : (
                    <span className="btn-round" data-empty="" role="img" aria-label={`${label} — ${c.connect.unset}`} title={`${label} — ${c.connect.unset}`}><Icon name={k} /></span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── cards ── */}
        <div className="grid gap-6 md:grid-cols-6">
          <Shell color="lilac" span="md:col-span-3">
            <Title c={c.who} ui={c.ui} />
            <p className="text-[1.05rem] leading-relaxed">{c.who.text}</p>
          </Shell>
          <Shell color="mint" span="md:col-span-3">
            <Title c={c.skills} ui={c.ui} draft={c.skills.draft} />
            <Chips items={c.skills.items} to={to("skills")} />
          </Shell>

          <Shell color="butter" span="md:col-span-6">
            <Title c={c.doing} ui={c.ui} draft={c.doing.draft} />
            <Tiles items={c.doing.items} to={to("doing")} />
          </Shell>

          <Shell color="sky" span="md:col-span-3">
            <Title c={c.lately} ui={c.ui} />
            <Rows items={c.lately.items} ui={c.ui} to={to("lately")} />
          </Shell>
          <Shell color="pink" span="md:col-span-3">
            <Title c={c.games} ui={c.ui} />
            <Rows items={c.games.items} ui={c.ui} to={to("games")} />
          </Shell>

          <Shell color="coral" span="md:col-span-4">
            <Title c={c.products} ui={c.ui} />
            {c.products.intro && <p className="mb-4 text-muted">{c.products.intro}</p>}
            <Chips items={c.products.items} to={to("products")} />
          </Shell>
          <Shell color="sky" span="md:col-span-2">
            <Title c={c.courses} ui={c.ui} />
            <p className="mb-4 text-muted">{c.courses.intro}</p>
            <Chips items={c.courses.items} to={to("courses")} />
          </Shell>

          <Shell color="mint" span="md:col-span-3">
            <Title c={c.learning} ui={c.ui} />
            <Rows items={c.learning.items} ui={c.ui} to={to("learning")} />
          </Shell>
          <Shell color="butter" span="md:col-span-3">
            <Title c={c.sport} ui={c.ui} />
            <Chips items={c.sport.items} to={to("sport")} />
          </Shell>

          <Shell color="lilac" span="md:col-span-6">
            <Title c={c.loves} ui={c.ui} />
            <Chips items={c.loves.items} to={to("loves")} />
          </Shell>

          <Shell color="sky" span="md:col-span-6">
            <Title c={c.help} ui={c.ui} draft={c.help.draft} />
            <Tiles items={c.help.items} to={to("help")} />
          </Shell>

          <Shell id="connect" color="pink" span="md:col-span-6">
            <Title c={c.connect} ui={c.ui} />
            <p className="mb-5 text-muted">{c.connect.text}</p>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {(Object.keys(CONTACTS) as ContactKey[]).map((k) => {
                const h = href(k);
                const label = c.connect.labels[k] ?? k;
                return (
                  <li key={k}>
                    {h ? (
                      <a href={h} target={k === "email" ? undefined : "_blank"} rel="noopener noreferrer" className="pill"><Icon name={k} />{label}</a>
                    ) : (
                      <span className="pill" data-empty=""><Icon name={k} />{label}<span className="ms-auto text-xs">{c.connect.unset}</span></span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Shell>
        </div>
      </main>

      <footer className="pb-10 text-center text-sm text-muted">
        <p><span aria-hidden="true">✦</span> {c.ui.footer}</p>
      </footer>
    </>
  );
}
