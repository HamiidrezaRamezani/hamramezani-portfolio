"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/provider";
import { buildMailto, getTransport, validateContact, type ContactErrors, type ContactResult } from "@/lib/contact";
import { cn } from "@/lib/cn";

type Fields = "name" | "email" | "subject" | "message";
const EMPTY = { name: "", email: "", subject: "", message: "" };

export function ContactForm({ email }: { email: string }) {
  const { t, locale } = useI18n();
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  const honey = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const transport = getTransport({ mode: process.env.NEXT_PUBLIC_CONTACT_MODE, endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT, email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || email });

  const labels: Record<Fields, string> = { name: t.contact.form.name, email: t.contact.form.email, subject: t.contact.form.subject, message: t.contact.form.message };
  const errorText: Record<Fields, string> = { name: t.contact.errors.name, email: t.contact.errors.email, subject: t.contact.errors.subject, message: t.contact.errors.message };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honey.current?.value) return; // bots fill the hidden field; humans never see it
    const errs = validateContact(values);
    setErrors(errs);
    setResult(null);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setBusy(true);
    const res = await transport.send({ ...values, locale });
    setBusy(false);
    setResult(res);
    if (res.status === "mailto") window.location.href = res.href;
    if (res.status === "sent") setValues(EMPTY);
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  const field = (name: Fields, props: { type?: string; autoComplete?: string; textarea?: boolean }) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    const cls = cn(
      "w-full rounded-[3px] border bg-ink/60 px-4 py-3.5 text-[1rem] text-ice outline-none transition-colors placeholder:text-slate/60 focus:border-accent",
      err ? "border-red-400/70" : "border-line-strong",
    );
    const common = {
      id, name, value: values[name], "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
      "aria-required": true as const, autoComplete: props.autoComplete,
      onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [name]: ev.target.value })),
    };
    return (
      <div>
        <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[0.9rem] text-ice/85">
          {labels[name]}<span className="meta">{t.contact.form.required}</span>
        </label>
        {props.textarea ? <textarea {...common} rows={7} className={cn(cls, "resize-y")} /> : <input {...common} type={props.type ?? "text"} dir={name === "email" ? "ltr" : undefined} className={cn(cls, name === "email" && "text-start")} />}
        {err && <p id={`${id}-err`} className="mt-2 text-[0.85rem] text-red-300">{errorText[name]}</p>}
      </div>
    );
  };

  const errorFields = (Object.keys(errors) as Fields[]);

  return (
    <div>
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label={t.contact.form.title}>
        {errorFields.length > 0 && (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-[3px] border border-red-400/50 bg-red-400/10 p-4 text-[0.92rem] outline-none">
            <p className="font-medium">{t.contact.errors.summary}</p>
            <ul className="mt-2 list-disc ps-5 text-ice/80">
              {errorFields.map((f) => <li key={f}><a href={`#${uid}-${f}`} className="underline">{errorText[f]}</a></li>)}
            </ul>
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2">
          {field("name", { autoComplete: "name" })}
          {field("email", { type: "email", autoComplete: "email" })}
        </div>
        {field("subject", {})}
        {field("message", { textarea: true })}

        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
          <label>{t.contact.form.honeypot}<input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <button type="submit" disabled={busy} className="inline-flex h-12 items-center rounded-[3px] bg-ice px-7 font-medium text-obsidian transition-colors hover:bg-accent disabled:opacity-60">
          {busy ? t.contact.form.sending : t.contact.form.submit}
        </button>
      </form>

      <div ref={resultRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {result && result.status !== "mailto" && (
          <div className={cn("mt-8 rounded-[4px] border p-6", result.status === "sent" ? "border-accent/60 bg-accent/10" : result.status === "error" ? "border-red-400/50 bg-red-400/10" : "border-line-strong bg-graphite/50")}>
            <p className="display-sm">
              {result.status === "sent" ? t.contact.status.successTitle : result.status === "error" ? t.contact.errors.send : t.contact.status.notConfiguredTitle}
            </p>
            <p className="mt-2 text-[0.95rem] text-ice/75">
              {result.status === "sent" ? t.contact.status.successText : result.status === "error" ? result.reason : t.contact.status.notConfiguredText}
            </p>
            {result.status === "not-configured" && email && (
              <p className="mt-4 text-[0.9rem]"><a href={buildMailto(email, { ...values, locale })} className="text-accent underline" dir="ltr">{email}</a></p>
            )}
            {result.status === "sent" && <button type="button" onClick={() => setResult(null)} className="mt-4 text-[0.9rem] text-accent hover:underline">{t.contact.status.sendAnother}</button>}
          </div>
        )}
        {result?.status === "mailto" && (
          <div className="mt-8 rounded-[4px] border border-accent/60 bg-accent/10 p-6">
            <p className="display-sm">{t.contact.status.mailtoTitle}</p>
            <p className="mt-2 text-[0.95rem] text-ice/75">{t.contact.status.mailtoText}</p>
            <p className="mt-3" dir="ltr"><a className="text-accent underline" href={result.href}>{email}</a></p>
          </div>
        )}
      </div>
    </div>
  );
}
