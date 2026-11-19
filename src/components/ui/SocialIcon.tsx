import { Code2, Mail, MessageCircle, Send } from "lucide-react";
import type { SocialPlatform } from "@/content/types";

type Props = { platform: SocialPlatform | "email"; size?: number; className?: string };

/** lucide dropped brand glyphs, so the few we need are drawn here (simple, outline-style, currentColor). */
export function SocialIcon({ platform, size = 22, className }: Props) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, className };
  switch (platform) {
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10.5V16M8 7.8v.1M12 16v-5.5M12 13c0-1.7 1-2.7 2.4-2.7S17 11.3 17 13v3" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10 9.5 5 2.5-5 2.5z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.2 6.8v.1" />
        </svg>
      );
    case "whatsapp": return <MessageCircle size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
    case "telegram": return <Send size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
    case "github": return <Code2 size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
    case "email": return <Mail size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
  }
}
