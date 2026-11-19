import { describe, expect, it } from "vitest";
import { cleanHtml, decodeText, htmlToBlocks } from "@/content/providers/wordpress/sanitize";
import { mapProfile, mapProject, mapSettings, translationKeyOf } from "@/content/providers/wordpress/mappers";
import { LocalContentRepository } from "@/content/providers/local";

describe("cleanHtml / htmlToBlocks", () => {
  it("strips scripts, handlers and javascript: urls", () => {
    const out = cleanHtml('<p onclick="x()">a</p><script>alert(1)</script><a href="javascript:evil()">l</a><iframe src="x"></iframe>');
    expect(out).not.toMatch(/script|onclick|javascript:|iframe/i);
  });
  it("splits on h2/h3 and decodes entities", () => {
    const blocks = htmlToBlocks("<p>intro</p><h2>One &amp; Two</h2><p>body</p>");
    expect(blocks.map((b) => b.type)).toEqual(["html", "heading", "html"]);
    expect(decodeText("<b>Don&#8217;t</b>")).toBe("Don’t");
  });
});

describe("mappers", () => {
  it("groups Polylang translations under one key", () => {
    expect(translationKeyOf({ id: 34, translations: { en: 12, fa: 34 } })).toBe("wp-12");
  });
  it("maps a project with ACF fields and safe defaults", () => {
    const p = mapProject({
      id: 5, slug: "kalamechin", title: { rendered: "Kalamechin" }, excerpt: { rendered: "<p>A game</p>" }, content: { rendered: "<h2>A</h2><p>x</p>" },
      acf: { group: "personal", kind: "Android game", status: "live", stack: "Kotlin, SQLite", highlights: "One\nTwo", links: [{ label: "Bazaar", url: "https://x.test" }, { label: "empty", url: "" }], featured: "1" },
    }, "en");
    expect(p).toMatchObject({ slug: "kalamechin", group: "personal", status: "live", featured: true, stack: ["Kotlin", "SQLite"], highlights: ["One", "Two"] });
    expect(p.links).toHaveLength(1);
    const bad = mapProject({ id: 1, slug: "x", title: { rendered: "X" }, acf: { group: "weird", status: "nope" } }, "fa");
    expect(bad.group).toBe("personal");
    expect(bad.status).toBe("live");
  });
  it("maps settings: keeps known platforms (empty url allowed), drops unknown", () => {
    const s = mapSettings({ siteName: "H", email: "a@b.co", socials: [{ platform: "youtube", label: "YT", url: "" }, { platform: "myspace", url: "x" }], cvUrl: "/cv.pdf" }, "en");
    expect(s.socials).toEqual([{ platform: "youtube", label: "YT", url: "" }]);
    expect(s.cvUrl).toBe("/cv.pdf");
  });
  it("accepts a complete profile payload and rejects an incomplete one", async () => {
    const local = await new LocalContentRepository().getProfile("en");
    const payload: Partial<typeof local> = { ...local };
    delete payload.locale;
    expect(mapProfile(payload, "en").hero.line1).toBe(local.hero.line1);
    expect(() => mapProfile({ hero: {} }, "en")).toThrow(/missing/);
  });
});
