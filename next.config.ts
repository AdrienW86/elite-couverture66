import type { NextConfig } from "next";

// Images de la médiathèque CODE-V CMS (stockage Supabase public).
const cmsUrl = process.env.NEXT_PUBLIC_CVCMS_SUPABASE_URL ?? process.env.CVCMS_SUPABASE_URL;
const cmsHost = cmsUrl ? new URL(cmsUrl).hostname : null;

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  images: cmsHost
    ? { remotePatterns: [{ protocol: "https", hostname: cmsHost, pathname: "/storage/v1/object/public/media/**" }] }
    : undefined,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
export default config;
