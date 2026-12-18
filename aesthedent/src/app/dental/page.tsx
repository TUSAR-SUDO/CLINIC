import type { Metadata } from "next";
import SpecialtyHeader from "@/components/specialty/SpecialtyHeader";
import DentalHero from "@/components/dental/DentalHero";
import TreatmentsGrid from "@/components/dental/TreatmentsGrid";
import SpecialisationsIndex from "@/components/dental/SpecialisationsIndex";
import HowItWorks from "@/components/dental/HowItWorks";
import MeetDentists from "@/components/dental/MeetDentists";
import OtherServices from "@/components/dental/OtherServices";
import DentalFAQ from "@/components/dental/DentalFAQ";
import DentalBottomCta from "@/components/dental/DentalBottomCta";
import MedicalReviewNote from "@/components/seo/MedicalReviewNote";
import "@/styles/dental.css";
import "@/styles/clinic-content.css";
import { DENTAL_FAQ_ITEMS } from "@/lib/dental-faq";
import { breadcrumbNode, carePageNode, faqNode, graph, pageMetadata, serializeJsonLd } from "@/lib/seo";

const title = "Dentist in Old Town, Bhubaneswar";
const description =
  "Dentist in Old Town, Bhubaneswar — check-ups, root canal, implants, braces and 18 dental specialisations at Aesthédent, Lingaraj Temple Road. Call 96924 85602.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/dental",
  ogAlt: "Dental care at Aesthédent in Old Town, Bhubaneswar",
  keywords: [
    "dentist Old Town Bhubaneswar",
    "dental clinic near Lingaraj Temple",
    "dentist Samantarapur",
    "root canal Bhubaneswar",
    "braces and smile design Bhubaneswar",
    "teeth whitening Bhubaneswar",
    "Aesthédent dental",
  ],
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Dental", path: "/dental" },
] as const;

const dentalLd = graph([
  carePageNode({
    name: "Dental care",
    description,
    path: "/dental",
    treatments: [
      "Check-ups",
      "Cleaning",
      "Fillings",
      "Root canal",
      "Crowns and bridges",
      "Teeth whitening",
    ],
  }),
  faqNode(
    DENTAL_FAQ_ITEMS.map((item) => ({ question: item.q, answer: item.a })),
  ),
  breadcrumbNode(BREADCRUMBS),
]);

export default function DentalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(dentalLd) }}
      />
      <div className="dental-page-wrapper" id="top">
        <SpecialtyHeader label="Dental" activeIndex={0} theme="light" />
        <main id="main">
          <DentalHero />
          <TreatmentsGrid />
          <SpecialisationsIndex />
          <HowItWorks />
          <MeetDentists />
          <OtherServices />
          <DentalFAQ />
          <MedicalReviewNote theme="light" />
          <DentalBottomCta />
        </main>
      </div>
    </>
  );
}
