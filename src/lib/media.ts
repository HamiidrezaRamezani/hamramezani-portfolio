import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { withBasePath } from "./site";

const EXT = ["jpg", "jpeg", "png", "webp", "avif"];

/** Returns the URL of public/images/<name>.<ext> if you dropped such a file in, otherwise null (a cute placeholder shows). */
export function image(name: string): string | null {
  for (const e of EXT) {
    if (existsSync(join(process.cwd(), "public", "images", `${name}.${e}`))) return withBasePath(`/images/${name}.${e}`);
  }
  return null;
}
