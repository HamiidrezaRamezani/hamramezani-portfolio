/**
 * Contact integration boundary. The UI only talks to `submitContact()`.
 * Modes (NEXT_PUBLIC_CONTACT_MODE):
 *   none     → nothing is transmitted; the form is hidden (default when no email is configured)
 *   mailto   → opens the visitor's mail client (default when an email is set in src/config/contacts.ts)
 *   endpoint → POST JSON to NEXT_PUBLIC_CONTACT_ENDPOINT (Formspree, a WordPress REST route, serverless function, …)
 * To use a different service, implement `ContactTransport` and return it from `getTransport()`.
 */
export interface ContactPayload { name: string; email: string; subject: string; message: string; locale: string }

export type ContactResult =
  | { status: "sent" }
  | { status: "mailto"; href: string }
  | { status: "not-configured" }
  | { status: "error"; reason: string };

export interface ContactTransport { mode: "none" | "mailto" | "endpoint"; send(payload: ContactPayload): Promise<ContactResult> }

export type ContactErrors = Partial<Record<"name" | "email" | "subject" | "message", true>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Pure validation, shared by the form and the tests. */
export function validateContact(v: Pick<ContactPayload, "name" | "email" | "subject" | "message">): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = true;
  if (!EMAIL_RE.test(v.email.trim())) e.email = true;
  if (v.subject.trim().length < 3) e.subject = true;
  if (v.message.trim().length < 10) e.message = true;
  return e;
}

export function buildMailto(email: string, p: ContactPayload): string {
  const body = `${p.message}\n\n— ${p.name} <${p.email}>`;
  return `mailto:${email}?subject=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(body)}`;
}

export function getTransport(env: { mode?: string; endpoint?: string; email?: string } = {
  mode: process.env.NEXT_PUBLIC_CONTACT_MODE, endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT, email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
}): ContactTransport {
  // With an address but no explicit mode, a prefilled mailto is the most honest default (it really can deliver).
  const mode = (env.mode ?? (env.email ? "mailto" : "none")).toLowerCase();
  if (mode === "endpoint" && env.endpoint) {
    return {
      mode: "endpoint",
      async send(p) {
        try {
          const res = await fetch(env.endpoint as string, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(p) });
          return res.ok ? { status: "sent" } : { status: "error", reason: `HTTP ${res.status}` };
        } catch (e) {
          return { status: "error", reason: e instanceof Error ? e.message : "network" };
        }
      },
    };
  }
  if (mode === "mailto" && env.email) {
    const email = env.email;
    return { mode: "mailto", send: async (p) => ({ status: "mailto", href: buildMailto(email, p) }) };
  }
  return { mode: "none", send: async () => ({ status: "not-configured" }) };
}
