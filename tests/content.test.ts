import { describe, expect, it } from "vitest";
import { LocalContentRepository } from "@/content/providers/local";
import { getMessages } from "@/i18n/messages";

const repo = new LocalContentRepository();

function keys(o: unknown, prefix = ""): string[] {
  if (o === null || typeof o !== "object") return [prefix];
  if (Array.isArray(o)) return [`${prefix}[]`, ...o.flatMap((v) => (typeof v === "object" ? keys(v, `${prefix}[]`) : []))];
  return Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("messages", () => {
  it("en and fa dictionaries have identical key sets", () => {
    expect([...new Set(keys(getMessages("fa")))].sort()).toEqual([...new Set(keys(getMessages("en")))].sort());
  });
  it("no empty strings", () => {
    const walk = (o: unknown): string[] => (typeof o === "string" ? (o.trim() ? [] : ["empty"]) : o && typeof o === "object" ? Object.values(o).flatMap(walk) : []);
    expect(walk(getMessages("en"))).toEqual([]);
    expect(walk(getMessages("fa"))).toEqual([]);
  });
});

describe("profile", () => {
  it("both locales have the same structure and item counts", async () => {
    const en = await repo.getProfile("en");
    const fa = await repo.getProfile("fa");
    expect([...new Set(keys(fa))].sort()).toEqual([...new Set(keys(en))].sort());
    for (const k of ["approach", "services", "interests"] as const) {
      const a = (en[k] as { steps?: unknown[]; items?: unknown[] });
      const b = (fa[k] as { steps?: unknown[]; items?: unknown[] });
      expect((b.steps ?? b.items)?.length).toBe((a.steps ?? a.items)?.length);
    }
    expect(fa.resume.experience.length).toBe(en.resume.experience.length);
    expect(fa.hero.roles.length).toBe(en.hero.roles.length);
  });
  it("only uses icons from the allow-list", async () => {
    const allowed = new Set(["bot", "cpu", "dumbbell", "flask-conical", "gamepad-2", "graduation-cap", "layers", "lightbulb", "music", "repeat", "rocket", "scissors", "search", "smartphone", "sparkles", "trending-up"]);
    for (const l of ["en", "fa"] as const) {
      const p = await repo.getProfile(l);
      for (const card of [...p.approach.steps, ...p.services.items, ...p.interests.items]) expect(allowed.has(card.icon), card.icon).toBe(true);
    }
  });
  it("does not invent a master's degree as already earned", async () => {
    const p = await repo.getProfile("en");
    expect(p.resume.education.find((e) => /Master/.test(e.title))?.period).toBe("Planned");
  });
});

describe("projects", () => {
  it("translate 1:1 with matching group/status", async () => {
    const en = await repo.listProjects("en");
    const fa = await repo.listProjects("fa");
    expect(fa.map((p) => p.translationKey).sort()).toEqual(en.map((p) => p.translationKey).sort());
    for (const p of en) {
      const twin = fa.find((x) => x.translationKey === p.translationKey);
      expect(twin?.group).toBe(p.group);
      expect(twin?.status).toBe(p.status);
      expect(twin?.slug).toBe(p.slug);
    }
  });
  it("includes Kalamechin with its Cafe Bazaar link and Mythicany", async () => {
    const k = await repo.getProject("en", "kalamechin");
    expect(k?.links[0]?.url).toBe("https://cafebazaar.ir/app/com.rayastudio.kalamechin");
    expect(await repo.getProject("fa", "mythicany")).not.toBeNull();
  });
  it("marks every placeholder work sample as sample", async () => {
    const work = (await repo.listProjects("en")).filter((p) => p.group === "work");
    expect(work.length).toBeGreaterThan(0);
    expect(work.every((p) => p.sample)).toBe(true);
  });
  it("resolves translations and unknown slugs", async () => {
    expect(await repo.getTranslations("project", "en", "kalamechin")).toEqual({ en: "kalamechin", fa: "kalamechin" });
    expect(await repo.getProject("en", "nope")).toBeNull();
    expect(await repo.getTranslations("project", "en", "nope")).toEqual({});
  });
});

describe("settings", () => {
  it("exposes all social channels (empty url = not added yet) and an empty CV url", async () => {
    const s = await repo.getSettings("en");
    expect(s.socials.map((x) => x.platform)).toEqual(["linkedin", "youtube", "instagram", "whatsapp", "telegram", "github"]);
    expect(s.cvUrl).toBe("");
    expect((await repo.getSettings("fa")).siteName).toBe("هام رمضانی");
  });
});
