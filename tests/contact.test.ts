import { describe, expect, it } from "vitest";
import { buildMailto, getTransport, validateContact } from "@/lib/contact";

describe("validateContact", () => {
  it("accepts a valid message", () => {
    expect(validateContact({ name: "Ada", email: "ada@example.com", subject: "Hello", message: "A long enough message." })).toEqual({});
  });
  it("flags every invalid field", () => {
    expect(Object.keys(validateContact({ name: "", email: "nope", subject: "x", message: "short" })).sort()).toEqual(["email", "message", "name", "subject"]);
  });
});

describe("contact transport", () => {
  const payload = { name: "Ada", email: "ada@example.com", subject: "Hi there", message: "Body text here", locale: "en" };
  it("defaults to honest 'not configured'", async () => {
    const t = getTransport({});
    expect(t.mode).toBe("none");
    expect(await t.send(payload)).toEqual({ status: "not-configured" });
  });
  it("builds a mailto link", async () => {
    const r = await getTransport({ mode: "mailto", email: "me@example.com" }).send(payload);
    expect(r.status).toBe("mailto");
    expect(buildMailto("me@example.com", payload)).toMatch(/^mailto:me@example\.com\?subject=Hi%20there/);
  });
  it("falls back to none when mailto has no address", () => {
    expect(getTransport({ mode: "mailto" }).mode).toBe("none");
  });
});
