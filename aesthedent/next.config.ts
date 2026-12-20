import type { NextConfig } from "next";

/**
 * Security headers for the public site.
 *
 * Deliberately no Content-Security-Policy here: the app inlines JSON-LD and a
 * pre-paint intro script, so a strict policy needs nonces threaded through the
 * root layout. Ship the rest now, then add a CSP with nonces in one focused pass
 * (see README → Production checklist).
 */
const hasGtm = Boolean(process.env.NEXT_PUBLIC_GTM_ID?.trim());

const staticCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${hasGtm ? " https://www.googletagmanager.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://*.gstatic.com https://*.googleapis.com https://maps.google.com${hasGtm ? " https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com" : ""}`,
  "font-src 'self' data:",
  `connect-src 'self'${hasGtm ? " https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com" : ""}`,
  "frame-src https://maps.google.com https://www.google.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: staticCsp }]
    : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 78, 82, 84, 86, 88],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
