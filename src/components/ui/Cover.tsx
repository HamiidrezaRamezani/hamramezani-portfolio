import type { MediaImage } from "@/content/types";
import { ArtCover } from "@/components/art/ArtCover";
import { cn } from "@/lib/cn";

interface Props {
  image: MediaImage;
  /** Resolved public URL for a real image (lib/media.ts); falls back to generated art. */
  src?: string;
  decorative?: boolean;
  className?: string;
  priority?: boolean;
}

/** Project cover: the real screenshot/artwork when one was dropped into /public/images, else art-directed generative art. */
export function Cover({ image, src, decorative, className, priority }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- see PhotoFrame
        <img src={src} alt={decorative ? "" : image.alt} loading={priority ? "eager" : "lazy"} decoding="async" className="art-zoom h-full w-full object-cover" />
      ) : (
        <ArtCover seed={image.artSeed ?? 1} label={decorative ? undefined : image.alt} className="art-zoom h-full w-full" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
    </div>
  );
}
