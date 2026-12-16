# Aesthédent Technical SEO & Compliance Audit

**Last updated:** 2026-12-16

## Implemented in Codebase
- [x] **Static prerendering:** All 8 routes (`/`, `/dental`, `/skin`, `/hair`, `/pmu`, `/our-clinic`, `/doctors`, `/contact`) build as static pages (`○ (Static)`).
- [x] **Canonical & Hreflang:** `pageMetadata()` in `src/lib/seo.ts` emits canonical + `en-IN` + `x-default` alternates, OpenGraph, and Twitter cards.
- [x] **Structured Data (`@graph`):** `WebSite`, `MedicalClinic`/`Dentist`/`MedicalBusiness` (with `openingHoursSpecification`), `Physician`, `MedicalWebPage` (with `dateModified`, `lastReviewed`, `reviewedBy`), `FAQPage`, and `BreadcrumbList`.
- [x] **AI Search Crawlers (`src/app/robots.ts`):** Explicit `Allow: /` for `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Applebot-Extended`, `GPTBot`, and `Google-Extended`.
- [x] **E-E-A-T Placeholder Gate:** `/doctors` is set to `robots: { index: false, follow: true }` and excluded from `sitemap.ts` until Doctors 02–05 receive verified names, degrees, and State Council registration numbers.
- [x] **Visible Medical Review Attribution:** `<MedicalReviewNote />` rendered on `/dental`, `/skin`, `/hair`, `/pmu` matching `carePageNode()` schema.
- [x] **Privacy-Safe Analytics:** `src/lib/analytics.ts` emits `click_call` and `click_whatsapp` to `window.dataLayer` with **zero PHI** (never logs patient name, phone, or medical concern). GTM script + CSP allowlist activate only when `NEXT_PUBLIC_GTM_ID` is set.

## Pending Owner Actions (Off-Code)
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel when custom domain is connected.
- [ ] Verify custom domain in Google Search Console & Bing Webmaster Tools and submit `${SITE_URL}/sitemap.xml`.
- [ ] Set `NEXT_PUBLIC_GTM_ID` in Vercel and configure `click_call` / `click_whatsapp` as GA4 Key Events.
- [ ] Claim & verify Google Business Profile with exact NAP from `docs/seo/brand-entity-profile.md`, then add GBP URL to `sameAs` in `src/lib/seo.ts`.
- [ ] Supply real Doctor 02–05 names, qualifications, and registrations, then flip `/doctors` back to `index: true` and restore it in `src/app/sitemap.ts`.
