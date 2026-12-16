import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import SmoothScroll from "@/components/ui/SmoothScroll";
import SiteLoaderProvider from "@/components/ui/site-loader";
import { fraunces, geist } from "@/lib/fonts";
import {
  SITE_NAME,
  clinicNode,
  graph,
  physicianNodes,
  serializeJsonLd,
  websiteNode,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "@/styles/site-loader.css";
import "@/styles/lenis.css";
import "@/styles/skin.css";
import "@/styles/our-clinic.css";
import "@/styles/clinic-content.css";
import "@/styles/specialty.css";
import "@/styles/specialty-mobile.css";
import "@/styles/site-menu.css";
import "@/styles/press.css";
import "@/styles/home-concept.css";
import "@/styles/type-system.css";
import "@/styles/system.css";
import "@/styles/whatsapp-float.css";

const siteUrl = SITE_URL;

const homeTitle = "Aesthédent — Dentist, Skin, Hair & PMU in Bhubaneswar";
const homeDescription =
  "Dental, skin, hair and PMU clinic on Lingaraj Temple Road, Old Town, Bhubaneswar, near Samantarapur. Book with Dr. Manisha Mohanty — call 96924 85602.";

/** Name variants people actually type, including the unaccented spelling. */
const KEYWORDS = [
  "Aesthédent",
  "Aesthedent",
  "Aesthedent Clinic",
  "Aesthedent Bhubaneswar",
  "dental clinic Old Town Bhubaneswar",
  "dentist Lingaraj Temple Road",
  "dental clinic Samantarapur",
  "skin clinic Bhubaneswar",
  "acne and pigmentation treatment Bhubaneswar",
  "hair fall treatment Bhubaneswar",
  "permanent makeup Bhubaneswar",
  "PMU brows lips eyeliner Bhubaneswar",
  "Dr. Manisha Mohanty",
  "Dr. Shaswatee Panda",
  "multi speciality clinic Bhubaneswar",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: homeDescription,
  applicationName: SITE_NAME,
  authors: [{ name: `${SITE_NAME} Clinic`, url: siteUrl }],
  creator: `${SITE_NAME} Clinic`,
  publisher: `${SITE_NAME} Clinic`,
  category: "Dental and aesthetic clinic",
  keywords: KEYWORDS,
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", "x-default": "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: homeTitle,
    description: homeDescription,
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Aesthédent — dental, skin, hair and PMU care in Old Town, Bhubaneswar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og.png"],
  },
  formatDetection: { telephone: true, address: true, email: false },
  other: {
    "geo.region": "IN-OD",
    "geo.placename": "Bhubaneswar",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EEE8",
  colorScheme: "light",
};

/**
 * One entity graph for every page: the website, the clinic and both doctors.
 * Each page then adds its own nodes (service page, breadcrumbs, FAQs) that
 * reference these by @id, so search engines resolve one clinic, not six.
 */
const siteGraph = graph([websiteNode(), clinicNode(), ...physicianNodes()]);

const rawGtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const gtmId = rawGtmId && /^GTM-[A-Z0-9]+$/i.test(rawGtmId) ? rawGtmId : null;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${geist.variable}`}
      /* The intro script sets data-intro before hydration; that attribute is intentional. */
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteGraph) }}
        />
        {/* Marks repeat visits before first paint and failsafe-reveals if client JS stalls. */}
        <Script id="intro-seen" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("aesthedent:intro-seen")==="1"){document.documentElement.dataset.intro="seen";}else{setTimeout(function(){if(!window.__adIntroBooted){document.documentElement.dataset.intro="seen";try{sessionStorage.setItem("aesthedent:intro-seen","1");}catch(e){}}},3200);}}catch(e){}`}
        </Script>
        <noscript>
          <style>{`
            .site-loader { display: none !important; }
            .site-content-root { opacity: 1 !important; transform: none !important; pointer-events: auto !important; }
          `}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteLoaderProvider>
          <SmoothScroll>
            {children}
            <SiteFooter />
          </SmoothScroll>
          <WhatsAppFloat />
        </SiteLoaderProvider>
        {gtmId ? (
          <Script id="gtm-loader" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
