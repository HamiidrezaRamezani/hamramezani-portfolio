import { ContentError } from "../../repository";
import type { Locale } from "../../types";
import type { WordPressConfig } from "./config";

export type WpJson = Record<string, unknown>;

export class WordPressClient {
  constructor(private readonly cfg: WordPressConfig) {}

  private headers(): HeadersInit {
    const h: Record<string, string> = { Accept: "application/json" };
    if (this.cfg.authUser && this.cfg.authPassword) {
      h.Authorization = `Basic ${Buffer.from(`${this.cfg.authUser}:${this.cfg.authPassword}`).toString("base64")}`;
    }
    return h;
  }

  /** Adds the language parameter understood by Polylang (`lang`) and WPML (`lang`). */
  private params(locale: Locale | undefined, extra: Record<string, string | number | undefined>) {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(extra)) if (v !== undefined && v !== "") q.set(k, String(v));
    if (locale && this.cfg.i18nPlugin !== "none") q.set("lang", locale);
    return q;
  }

  /** Single request with timeout and typed errors. Returns parsed JSON and response headers. */
  async request<T>(path: string, query: URLSearchParams = new URLSearchParams()): Promise<{ data: T; headers: Headers }> {
    const url = `${this.cfg.apiUrl}${path}${query.toString() ? `?${query}` : ""}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15_000);
    try {
      const res = await fetch(url, {
        headers: this.headers(),
        signal: ctrl.signal,
        next: { revalidate: this.cfg.revalidateSeconds },
      });
      if (!res.ok) {
        throw new ContentError(`WordPress responded ${res.status} for ${path}`, undefined, res.status);
      }
      return { data: (await res.json()) as T, headers: res.headers };
    } catch (cause) {
      if (cause instanceof ContentError) throw cause;
      throw new ContentError(`WordPress request failed for ${path}`, cause);
    } finally {
      clearTimeout(timer);
    }
  }

  /** Fetches every page of a collection (WordPress caps per_page at 100). */
  async list(
    restBase: string,
    locale: Locale | undefined,
    extra: Record<string, string | number | undefined> = {},
  ): Promise<WpJson[]> {
    const out: WpJson[] = [];
    let page = 1;
    let totalPages = 1;
    do {
      const { data, headers } = await this.request<WpJson[]>(
        restBase,
        this.params(locale, { per_page: 100, page, _embed: 1, ...extra }),
      );
      out.push(...data);
      totalPages = Number(headers.get("X-WP-TotalPages") ?? 1) || 1;
      page += 1;
    } while (page <= totalPages);
    return out;
  }

  async bySlug(restBase: string, locale: Locale, slug: string): Promise<WpJson | null> {
    const { data } = await this.request<WpJson[]>(restBase, this.params(locale, { slug, _embed: 1 }));
    return data[0] ?? null;
  }

  async byId(restBase: string, id: number): Promise<WpJson | null> {
    try {
      const { data } = await this.request<WpJson>(`${restBase}/${id}`, this.params(undefined, { _embed: 1 }));
      return data;
    } catch (e) {
      if (e instanceof ContentError && e.status === 404) return null;
      throw e;
    }
  }

  async custom<T>(path: string, locale: Locale): Promise<T> {
    return (await this.request<T>(path, this.params(locale, {}))).data;
  }
}
