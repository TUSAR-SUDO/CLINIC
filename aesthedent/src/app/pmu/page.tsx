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

const data = SPECIALTIES.pmu;

const title = "Permanent Makeup in Bhubaneswar";
const description =
  "Permanent makeup in Bhubaneswar — brows, lips and eyeliner, mapped with you at Aesthédent, Old Town. Call 96924 85602.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/pmu",
  ogAlt: "Permanent makeup at Aesthédent in Old Town, Bhubaneswar",
  keywords: [
    "permanent makeup Bhubaneswar",
    "PMU Bhubaneswar",
    "permanent eyebrows Bhubaneswar",
    "permanent eyeliner Bhubaneswar",
    "lip PMU Bhubaneswar",
    "PMU near Lingaraj Temple",
    "Aesthédent PMU",
  ],
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "PMU", path: "/pmu" },
] as const;

const pmuLd = graph([
  carePageNode({
    name: "Permanent makeup (PMU)",
    description,
    path: "/pmu",
    treatments: data.focus.map((item) => item.name),
  }),
  faqNode(data.faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))),
  breadcrumbNode(BREADCRUMBS),
]);

export default function PmuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pmuLd) }}
      />
      <div className="spec-page spec-page--pmu" id="top">
        <SpecialtyHeader label={data.label} activeIndex={data.navIndex} theme={data.theme} />
        <main id="main">
          <SpecialtyHero data={data} />
          <FocusIndex data={data} />
          <JourneyFolder data={data} />
          <VisitSteps data={data} />
          <CrossLinks data={data} />
          <SpecialtyFaq data={data} />
          <MedicalReviewNote theme="light" />
          <ClosingCta data={data} />
        </main>
      </div>
      <BookingDock bookingLabel={data.bookingLabel} theme="light" />
    </>
  );
}
