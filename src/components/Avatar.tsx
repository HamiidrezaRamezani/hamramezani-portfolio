import { image } from "@/lib/media";

/** Round photo with a neon ring. Drop public/images/portrait.jpg to replace the "H". */
export function Avatar({ alt, size = 248 }: { alt: string; size?: number }) {
  const src = image("portrait");
  return (
    <div className="avatar">
      <div>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} width={size} height={size} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true" className="neon-text text-7xl font-extrabold">H</span>
        )}
      </div>
    </div>
  );
}
