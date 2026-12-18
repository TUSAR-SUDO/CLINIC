import type { Metadata } from "next";
import SpecialtyHeader from "@/components/specialty/SpecialtyHeader";
import SpecialtyHero from "@/components/specialty/SpecialtyHero";
import FocusIndex from "@/components/specialty/FocusIndex";
import JourneyFolder from "@/components/specialty/JourneyFolder";
import VisitSteps from "@/components/specialty/VisitSteps";
import CrossLinks from "@/components/specialty/CrossLinks";
import SpecialtyFaq from "@/components/specialty/SpecialtyFaq";
import ClosingCta from "@/components/specialty/ClosingCta";
import MedicalReviewNote from "@/components/seo/MedicalReviewNote";
import "@/styles/specialty.css";
import "@/styles/specialty-mobile.css";
import BookingDock from "@/components/specialty/BookingDock";
import { SPECIALTIES } from "@/lib/specialty";
import { breadcrumbNode, carePageNode, faqNode, graph, pageMetadata, serializeJsonLd } from "@/lib/seo";

const data = SPECIALTIES.hair;

const title = "Hair Fall & Scalp Treatment in Bhubaneswar";
const description =
  "Hair-fall and scalp care in Old Town, Bhubaneswar. A consultation-led plan at Aesthédent on Lingaraj Temple Road. Call 96924 85602.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/hair",
  ogAlt: "Hair-fall and scalp care at Aesthédent in Old Town, Bhubaneswar",
  keywords: [
    "hair fall treatment Bhubaneswar",
    "hair loss clinic Bhubaneswar",
    "scalp treatment Bhubaneswar",
    "hair clinic Samantarapur",
    "hair treatment near Lingaraj Temple",
    "Aesthédent hair",
  ],
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Hair", path: "/hair" },
] as const;

const hairLd = graph([
  carePageNode({
    name: "Hair and scalp care",
    description,
    path: "/hair",
    treatments: data.focus.map((item) => item.name),
  }),
  faqNode(data.faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))),
  breadcrumbNode(BREADCRUMBS),
]);

export default function HairPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(hairLd) }}
      />
      <div className="spec-page spec-page--hair" id="top">
        <SpecialtyHeader label={data.label} activeIndex={data.navIndex} theme={data.theme} />
        <main id="main">
          <SpecialtyHero data={data} />
          <FocusIndex data={data} />
          <JourneyFolder data={data} />
          <VisitSteps data={data} />
          <CrossLinks data={data} />
          <SpecialtyFaq data={data} />
          <MedicalReviewNote theme="dark" />
          <ClosingCta data={data} />
        </main>
      </div>
      <BookingDock bookingLabel={data.bookingLabel} theme="dark" />
    </>
  );
}
