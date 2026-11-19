export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hamramezani.com").replace(/\/+$/, "");
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
export const IS_EXPORT = process.env.NEXT_OUTPUT === "export";

/** Absolute public URL. Adds trailing slash in export mode to match the generated files. */
export function absoluteUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const withSlash = IS_EXPORT && !p.endsWith("/") ? `${p}/` : p;
  return `${SITE_URL}${BASE_PATH}${withSlash}`;
}

/** Prefix for fetch()/<img>/<a href> to files that Next does not rewrite for us. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
