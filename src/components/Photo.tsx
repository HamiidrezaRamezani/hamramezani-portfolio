/* eslint-disable @next/next/no-img-element */
const DEV = process.env.NODE_ENV !== "production";

/** Shows public/images/<name>.* if you added it. While developing, an empty slot tells you the file name; on the live site nothing shows. */
export function Photo({ src, name, alt, className = "" }: { src: string | null; name: string; alt: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`h-full w-full rounded-[inherit] object-cover ${className}`} />;
  if (!DEV) return null;
  return <div className={`grid h-full min-h-32 w-full place-items-center rounded-[inherit] border border-dashed border-line text-xs text-muted ${className}`}>public/images/{name}.jpg</div>;
}
