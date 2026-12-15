import type { NextConfig } from "next";

/**
 * Content-Security-Policy.
 *
 * The browser only ever talks to this origin: GitHub data is fetched on the
 * server and the contact form posts to /api/contact, which forwards to the
 * mail relay server-side. `unsafe-inline` on script-src is still required by
 * next-themes (blocking inline script that prevents a theme flash), the
 * JSON-LD block and Next's inline bootstrap; moving to nonces would force
 * every page to render dynamically. `unsafe-eval` is added in development
 * only, where React uses eval for debugging stacks.
 *
 * `upgrade-insecure-requests` is sent only from Vercel builds (VERCEL=1),
 * where the site is HTTPS. WebKit also upgrades http://localhost, so with it
 * a local `next start` loads nothing in Safari.
 */
const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  // Isolates the window from any page it opens or that opens it.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework version to scanners.
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // A single 404 for every unmatched URL. The root layout lives under
  // [locale], so a per-locale not-found.tsx only rendered on the client.
  // The repo owner removed AGENTS.md on purpose; stop next dev re-creating it.
  agentRules: false,
  experimental: { globalNotFound: true, agentUpgrade: false },
  // The project was renamed: keep links already shared working.
  async redirects() {
    return [
      {
        source: "/:locale/projects/aldino",
        destination: "/:locale/projects/geoespacial",
        permanent: true,
      },
      // An image embedded in the original project's README uses the old folder.
      {
        source: "/projects/aldino/:file",
        destination: "/projects/geoespacial/:file",
        permanent: true,
      },
      // The résumés were renamed; links to the old files keep working.
      { source: "/cv/Curriculo_Henrique_Pella_PT.pdf", destination: "/cv/Curriculo_Henrique_Pella.pdf", permanent: true },
      { source: "/cv/Resume_Henrique_Pella_EN.pdf", destination: "/cv/Resume_Henrique_Pella.pdf", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
