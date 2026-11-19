import "server-only";
import type { ContentRepository } from "./repository";
import { LocalContentRepository } from "./providers/local";

let instance: ContentRepository | null = null;

/**
 * Provider switch. Set CONTENT_PROVIDER=wordpress to read from the WordPress REST API.
 * Pages and components only ever see the ContentRepository interface.
 */
export function getContent(): ContentRepository {
  if (instance) return instance;
  const provider = (process.env.CONTENT_PROVIDER ?? "local").toLowerCase();
  if (provider === "wordpress") {
    // Loaded lazily so the local build never evaluates CMS code or env requirements.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { WordPressContentRepository } = require("./providers/wordpress") as typeof import("./providers/wordpress");
    instance = new WordPressContentRepository();
  } else {
    instance = new LocalContentRepository();
  }
  return instance;
}

export type { ContentRepository } from "./repository";
export * from "./types";
