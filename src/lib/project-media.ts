import "server-only";
import type { Project } from "@/content/types";
import { publicImage, publicImageSeries } from "./media";

export interface ProjectWithMedia extends Project {
  coverSrc?: string;
  gallerySrc: string[];
}

/**
 * Resolves real images for a project by file-name convention (see lib/media.ts).
 * CMS images (cover.src from WordPress) win when present.
 */
export function withMedia(project: Project): ProjectWithMedia {
  return {
    ...project,
    coverSrc: project.cover.src || publicImage(`${project.slug}-cover`),
    gallerySrc: project.gallery.map((g) => g.src).filter((s): s is string => Boolean(s)).concat(publicImageSeries(project.slug)),
  };
}
