import type { MetadataRoute } from "next";
import { SITE_LAST_UPDATED } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/dental", changeFrequency: "monthly", priority: 0.9 },
  { path: "/skin", changeFrequency: "monthly", priority: 0.9 },
  { path: "/hair", changeFrequency: "monthly", priority: 0.9 },
  { path: "/pmu", changeFrequency: "monthly", priority: 0.9 },
  { path: "/our-clinic", changeFrequency: "monthly", priority: 0.8 },
  // /doctors is excluded until placeholder profiles (Doctors 02–05) are replaced with verified clinician details.
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
] as const;

/**
 * A fixed date keeps the sitemap prerendered instead of regenerated per
 * request. Bump SITE_LAST_UPDATED when page content changes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_LAST_UPDATED);

  return ROUTES.map((route) => ({
    url: new URL(route.path, `${SITE_URL}/`).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
