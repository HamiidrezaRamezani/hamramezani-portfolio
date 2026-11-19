import { ContentError } from "../../repository";

export type I18nPlugin = "polylang" | "wpml" | "none";

export interface WordPressConfig {
  /** e.g. https://cms.example.com/wp-json  (no trailing slash) */
  apiUrl: string;
  authUser?: string;
  authPassword?: string;
  i18nPlugin: I18nPlugin;
  revalidateSeconds: number;
}

/** Reads configuration from the environment. Nothing is hardcoded. */
export function readWordPressConfig(env: NodeJS.ProcessEnv = process.env): WordPressConfig {
  const apiUrl = env.WORDPRESS_API_URL?.trim().replace(/\/+$/, "");
  if (!apiUrl) {
    throw new ContentError(
      "CONTENT_PROVIDER=wordpress requires WORDPRESS_API_URL (e.g. https://cms.example.com/wp-json).",
    );
  }
  try {
    new URL(apiUrl);
  } catch (cause) {
    throw new ContentError(`WORDPRESS_API_URL is not a valid URL: ${apiUrl}`, cause);
  }
  const plugin = (env.WORDPRESS_I18N_PLUGIN ?? "polylang").toLowerCase();
  return {
    apiUrl,
    authUser: env.WORDPRESS_AUTH_USER || undefined,
    authPassword: env.WORDPRESS_AUTH_PASSWORD || undefined,
    i18nPlugin: plugin === "wpml" || plugin === "none" ? plugin : "polylang",
    revalidateSeconds: Number(env.WORDPRESS_REVALIDATE_SECONDS ?? 300) || 300,
  };
}
