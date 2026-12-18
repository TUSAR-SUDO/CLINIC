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

const data = SPECIALTIES.skin;

const title = "Skin Clinic in Bhubaneswar";
const description =
  "Skin clinic in Old Town, Bhubaneswar for acne, pigmentation, anti-ageing and medical facials with Dr. Manisha Mohanty at Aesthédent. Call 96924 85602.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/skin",
  ogAlt: "Skin care at Aesthédent in Old Town, Bhubaneswar",
  keywords: [
    "skin clinic Bhubaneswar",
    "acne treatment Bhubaneswar",
    "pigmentation treatment Bhubaneswar",
    "anti-ageing treatment Bhubaneswar",
    "medical facial Bhubaneswar",
    "skin clinic Samantarapur",
    "Aesthédent skin",
  ],
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Skin", path: "/skin" },
] as const;

const skinLd = graph([
  carePageNode({
    name: "Skin care",
    description,
    path: "/skin",
    treatments: data.focus.map((item) => item.name),
  }),
  faqNode(data.faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))),
  breadcrumbNode(BREADCRUMBS),
]);

export default function SkinPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(skinLd) }}
      />
      <div className="spec-page spec-page--skin" id="top">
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
