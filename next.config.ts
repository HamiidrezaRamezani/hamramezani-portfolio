import type { NextConfig } from "next";

/**
 * Two deployment modes, one codebase:
 *  - default            → Node.js server (`next start`) or any Node-capable host (Vercel, VPS, Docker…)
 *  - NEXT_OUTPUT=export → fully static `out/` directory for hosts that only serve files (incl. PHP-only WordPress hosting)
 *
 * NEXT_PUBLIC_BASE_PATH lets the static export live in a sub-directory (e.g. /site) when needed.
 */
const isExport = process.env.NEXT_OUTPUT === "export";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  trailingSlash: isExport, // /en/about/ → en/about/index.html, works on any static host
  basePath: basePath || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // The Next image optimizer needs a server. In export mode images are served as-is.
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Lets us render a bilingual 404 without a root layout (needed because <html lang dir> lives in [locale]/layout).
    globalNotFound: true,
  },
};

export default nextConfig;
