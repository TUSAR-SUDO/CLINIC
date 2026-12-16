import type { Metadata } from "next";
import { CLINIC } from "./clinic";
import { SITE_URL } from "./site";

/**
 * The site's SEO surface in one place.
 *
 * Everything here is built from facts the clinic has supplied (name, address,
 * phone, doctors, services). Nothing invented: no prices, no ratings, no
 * opening-hour claims beyond the confirmed table, no social profiles.
 */

export const SITE_NAME = "Aesthédent";
export const CLINIC_NODE_ID = `${SITE_URL}/#clinic`;
export const WEBSITE_NODE_ID = `${SITE_URL}/#website`;

/** Used for `sitemap.xml` and any date stamped into structured data. */
export const SITE_LAST_UPDATED = "2026-12-16";

/**
 * Localities the clinic presents itself as serving. "Old Town" and
 * "Lingaraj Temple Road" come from the address; Samantarapur is the adjoining
 * locality the owner asked to be found for. Kept as a service area — not a
 * second street address.
 */
export const AREAS_SERVED = [
  "Old Town",
  "Lingaraj Temple Road",
  "Samantarapur",
  "Bhubaneswar",
  "Odisha",
] as const;

const OG_IMAGE = { url: "/og.png", width: 1200, height: 630 };

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${CLINIC.address.line1}, ${CLINIC.address.line2}`,
  addressLocality: CLINIC.address.city,
  addressRegion: CLINIC.address.state,
  postalCode: CLINIC.address.postalCode,
  addressCountry: CLINIC.address.country,
};

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/^dr\.?\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const DOCTOR_NODE_IDS = CLINIC.doctors.map(
  (doctor) => `${SITE_URL}/our-clinic#${slug(doctor.name)}`,
);

/* ---------------------------------------------------------------- metadata */

interface PageMetaInput {
  /** Page title without the brand suffix; the layout template appends it. */
  title: string;
  description: string;
  path: string;
  ogAlt: string;
  keywords?: readonly string[];
}

/**
 * Per-page metadata: canonical, language alternates, Open Graph and Twitter.
 * Titles stay short enough (≤60 characters with the brand) to avoid truncation
 * in results; descriptions are written to fit a single snippet.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogAlt,
  keywords,
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  // The home canonical is absolute so it always carries the trailing slash.
  const canonical = path === "/" ? `${SITE_URL}/` : path;

  return {
    title,
    description,
    ...(keywords ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical,
      languages: { "en-IN": canonical, "x-default": canonical },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [{ ...OG_IMAGE, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}

/* ------------------------------------------------------- structured data */

/** The clinic as a single entity, referenced by `@id` from every other node. */
export function clinicNode() {
  return {
    "@type": ["MedicalClinic", "Dentist", "MedicalBusiness"],
    "@id": CLINIC_NODE_ID,
    name: CLINIC.name,
    alternateName: [
      "Aesthedent",
      "Aesthedent Clinic",
      "Aesthédent",
      "Aesthetident",
      "Aesthédent Clinic Bhubaneswar",
    ],
    url: SITE_URL,
    description:
      "Multi-speciality aesthetic clinic in Old Town, Bhubaneswar offering dental, skin, hair and permanent makeup (PMU) care under one roof.",
    slogan: CLINIC.tagline,
    telephone: CLINIC.phone.primaryHref.replace("tel:", ""),
    image: `${SITE_URL}/og.png`,
    logo: `${SITE_URL}/images/logo/aesthedent-icon.png`,
    address: postalAddress,
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Place", name })),
    // Dentistry only: the clinic's registered practitioner is a dental surgeon.
    // Skin, hair and PMU care are declared through availableService, which keeps
    // the markup to what the clinic has actually confirmed.
    medicalSpecialty: "Dentistry",
    founder: { "@id": DOCTOR_NODE_IDS[0] },
    employee: DOCTOR_NODE_IDS.map((id) => ({ "@id": id })),
    availableService: [
      {
        "@type": "MedicalTherapy",
        name: "Dental care",
        description:
          "Check-ups, cleaning, fillings, root canal treatment, crowns and bridges, teeth whitening, braces and 18 dental specialisations.",
        url: `${SITE_URL}/dental`,
      },
      {
        "@type": "MedicalTherapy",
        name: "Skin care",
        description: "Acne care, pigmentation, anti-ageing and medical facials.",
        url: `${SITE_URL}/skin`,
      },
      {
        "@type": "MedicalTherapy",
        name: "Hair and scalp care",
        description: "Hair-fall care and scalp treatments, starting with a consultation.",
        url: `${SITE_URL}/hair`,
      },
      {
        "@type": "MedicalTherapy",
        name: "Permanent makeup (PMU)",
        description: "Brows, lips and eyeliner, mapped with you before anything is placed.",
        url: `${SITE_URL}/pmu`,
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "13:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "16:30",
        closes: "20:30",
      },
    ],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_NODE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: { "@id": CLINIC_NODE_ID },
    about: { "@id": CLINIC_NODE_ID },
  };
}

/**
 * Both doctors as `Physician` entities, so a search for either name resolves to
 * this clinic. Dr. Shaswatee Panda deliberately has no image.
 */
export function physicianNodes() {
  const alumni: Record<string, string[]> = {
    "Dr. Manisha Mohanty": [
      "Siksha 'O' Anusandhan University",
      "AIPH University",
      "ILAMED, Germany",
    ],
  };

  return CLINIC.doctors.map((doctor, index) => {
    const id = DOCTOR_NODE_IDS[index];
    const isOwner = index === 0;

    return {
      "@type": "Physician",
      "@id": id,
      name: doctor.name,
      alternateName: doctor.name.replace("Dr. ", "Dr "),
      jobTitle: doctor.role,
      description: `${doctor.name} — ${doctor.role}. ${doctor.credentials}.`,
      url: `${SITE_URL}/our-clinic#our-clinic-team`,
      telephone: CLINIC.phone.primaryHref.replace("tel:", ""),
      medicalSpecialty: "Dentistry",
      worksFor: { "@id": CLINIC_NODE_ID },
      ...(doctor.avatar ? { image: `${SITE_URL}${doctor.avatar}` } : {}),
      ...(doctor.registration
        ? { identifier: `Regd. No. ${doctor.registration}` }
        : {}),
      ...(alumni[doctor.name]
        ? {
            alumniOf: alumni[doctor.name].map((name) => ({
              "@type": "CollegeOrUniversity",
              name,
            })),
          }
        : {}),
      knowsAbout: isOwner
        ? ["Dentistry", "Aesthetic medicine", "Permanent makeup"]
        : ["Endodontics", "Conservative dentistry", "Restorative care"],
    };
  });
}

export function breadcrumbNode(items: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqNode(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** A treatment page as a `MedicalWebPage` about one service of the clinic. */
export function carePageNode({
  name,
  description,
  path,
  treatments,
}: {
  name: string;
  description: string;
  path: string;
  treatments: readonly string[];
}) {
  return {
    "@type": "MedicalWebPage",
    "@id": `${SITE_URL}${path}#page`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: "en-IN",
    dateModified: SITE_LAST_UPDATED,
    lastReviewed: SITE_LAST_UPDATED,
    reviewedBy: { "@id": DOCTOR_NODE_IDS[0] },
    isPartOf: { "@id": WEBSITE_NODE_ID },
    about: { "@id": CLINIC_NODE_ID },
    provider: { "@id": CLINIC_NODE_ID },
    mainEntity: {
      "@type": "MedicalTherapy",
      name,
      description,
      provider: { "@id": CLINIC_NODE_ID },
      availableAtOrFrom: { "@id": CLINIC_NODE_ID },
      areaServed: AREAS_SERVED.map((area) => ({ "@type": "Place", name: area })),
      ...(treatments.length
        ? {
            hasPart: treatments.map((treatment) => ({
              "@type": "MedicalTherapy",
              name: treatment,
            })),
          }
        : {}),
    },
  };
}

/** A single JSON-LD block; keep one script per page to limit DOM noise. */
export function graph(nodes: readonly unknown[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Escape `<` as `\u003c` so inline JSON-LD cannot prematurely close its script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
