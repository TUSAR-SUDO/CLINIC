/**
 * Public origin used for canonical metadata, robots and the sitemap.
 *
 * Set NEXT_PUBLIC_SITE_URL to the production domain before deploying. When the
 * site is hosted on Vercel, its production domain is used automatically as a
 * fallback so canonical URLs never ship as localhost.
 *
 * A wrong origin here de-indexes the site: Google follows the canonical, so this
 * must match the domain the site is actually served from.
 */
const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelDomain =
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL?.trim() ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

const resolved =
  explicit || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const SITE_URL = resolved.replace(/\/+$/, "");

if (
  process.env.NODE_ENV === "production" &&
  !explicit &&
  !vercelDomain &&
  typeof window === "undefined"
) {
  console.warn(
    "[seo] NEXT_PUBLIC_SITE_URL is not set. Canonical URLs, Open Graph URLs, sitemap.xml and robots.txt will point at http://localhost:3000.",
  );
}
