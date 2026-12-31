const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy tuned to what the site actually loads:
// - Next.js hydration needs inline scripts (and eval in dev only)
// - fonts are self-hosted via next/font
// - images: local, data/blob previews, and https (Vercel Blob uploads)
// - fetches are same-origin only; wa.me/LinkedIn are plain links, not embeds
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProd
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

/** @type {import('next').NextConfig} */
export default {
  images: {
    formats: ["image/avif", "image/webp"],
    // Largest rendered image is ~505 CSS px (portrait ~420px, full-width
    // on mobile); 1600w covers DPR 2 without 1920/2048/3840 candidates
    // bloating every srcset and risking oversized downloads.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600],
    imageSizes: [256, 384, 512],
    // Optimized variants are content-addressed by URL+width+quality;
    // cache them for a month instead of the 60s default.
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  poweredByHeader: false,
  // Consolidate the old Vercel domain onto the real one: without this
  // the same pages are reachable (and indexable) on two hosts, and
  // link equity splits despite the canonical tag. Exact host only, so
  // preview deployments (*.vercel.app) are unaffected.
  async redirects() {
    return [
      // Volt Store case study moved under /projects/ with the other
      // case studies; keep the old /work/ URLs working permanently.
      {
        source: "/work/volt-store",
        destination: "/projects/volt-store",
        permanent: true,
      },
      {
        source: "/en/work/volt-store",
        destination: "/en/projects/volt-store",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "abdelrahman-portfolio-liard.vercel.app" }],
        destination: "https://www.abdelrahman-dev.me/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    // Public assets rarely change; a week of cache + SWR speeds repeat
    // visits (Core Web Vitals) without trapping a replaced image for
    // long. HTML/API responses are untouched.
    const assetCache = [
      { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
    ];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: noindex },
      { source: "/admin", headers: noindex },
      { source: "/api/:path*", headers: noindex },
      { source: "/images/:path*", headers: assetCache },
      { source: "/og.png", headers: assetCache },
      { source: "/Abdelrahman_Mostafa_CV.pdf", headers: assetCache },
    ];
  },
};
