import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@/styles/globals.css";

export const metadata = { title: "Ham Ramezani", robots: { index: false, follow: true } };

export default function RedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
