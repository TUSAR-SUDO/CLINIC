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
import { CLINIC } from "@/lib/clinic";

const title = "Dental Care | Comprehensive Smiles & Treatments | Aesthédent";
const description =
  "Dental care at Aesthédent in Old Town, Bhubaneswar — general dentistry, implants and surgery, root canal treatment, smile designing, braces, laser dentistry and 18 specialisations under one roof.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/dental" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Aesthédent",
    title,
    description,
    url: "/dental",
    images: [
      {
        url: "/images/hero/dental.webp",
        width: 1295,
        height: 1215,
        alt: "Patient with a bright, healthy smile at Aesthédent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero/dental.webp"],
  },
};

const dentalSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness"],
  name: "Aesthédent Dental Care",
  description:
    "Comprehensive dental treatments including exams, root canal, teeth whitening, crowns, and smile design in Old Town, Bhubaneswar.",
  telephone: CLINIC.phone.primaryHref.replace("tel:", ""),
  areaServed: { "@type": "City", name: CLINIC.address.city },
  employee: CLINIC.doctors.map((doctor) => ({
    "@type": "Person",
    name: doctor.name,
    description: doctor.credentials,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${CLINIC.address.line1}, ${CLINIC.address.line2}`,
    addressLocality: CLINIC.address.city,
    addressRegion: CLINIC.address.state,
    postalCode: CLINIC.address.postalCode,
    addressCountry: CLINIC.address.country,
  },
  medicalSpecialty: "Dentistry",
  availableService: [
    { "@type": "MedicalProcedure", name: "Check-ups & Exams" },
    { "@type": "MedicalProcedure", name: "Scaling & Teeth Cleaning" },
    { "@type": "MedicalProcedure", name: "Restorative Fillings" },
    { "@type": "MedicalProcedure", name: "Root Canal Treatment" },
    { "@type": "MedicalProcedure", name: "Crowns & Bridges" },
    { "@type": "MedicalProcedure", name: "Teeth Whitening" },
  ],
};

export default function DentalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentalSchema) }}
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
          <DentalBottomCta />
        </main>
      </div>
    </>
  );
}

