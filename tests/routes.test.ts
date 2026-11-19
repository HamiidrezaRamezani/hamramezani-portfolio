import { describe, expect, it } from "vitest";
import { localizePath, splitLocale, switchLocalePath, allLocalizedPaths } from "@/i18n/routes";

describe("localizePath / splitLocale", () => {
  it("prefixes locales and normalises the root", () => {
    expect(localizePath("en", "/")).toBe("/en");
    expect(localizePath("fa", "/about")).toBe("/fa/about");
    expect(localizePath("fa", "about/")).toBe("/fa/about");
  });
  it("splits a locale off a pathname", () => {
    expect(splitLocale("/fa/work/atlas")).toEqual({ locale: "fa", rest: "/work/atlas" });
    expect(splitLocale("/en")).toEqual({ locale: "en", rest: "/" });
    expect(splitLocale("/zz/about")).toEqual({ locale: null, rest: "/zz/about" });
  });
  it("builds all localized paths", () => {
    expect(allLocalizedPaths("/now")).toEqual({ en: "/en/now", fa: "/fa/now" });
  });
});

describe("switchLocalePath", () => {
  const alternates = {
    "/en/work/a": { en: "/en/work/a", fa: "/fa/work/b" },
    "/en/work/only-en": { en: "/en/work/only-en" },
  };
  it("swaps the prefix for static pages", () => {
    expect(switchLocalePath("/en/about", "fa")).toBe("/fa/about");
    expect(switchLocalePath("/fa", "en")).toBe("/en");
  });
  it("goes to the equivalent translated entity", () => {
    expect(switchLocalePath("/en/work/a", "fa", alternates)).toBe("/fa/work/b");
  });
  it("falls back to the section index when untranslated", () => {
    expect(switchLocalePath("/en/work/only-en", "fa", alternates)).toBe("/fa/work");
  });
  it("sends unknown paths to the target home", () => {
    expect(switchLocalePath("/nope", "fa")).toBe("/fa");
  });
});
