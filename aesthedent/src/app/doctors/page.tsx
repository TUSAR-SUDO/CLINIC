import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import DoctorsDirectory from "@/components/doctors/DoctorsDirectory";
import { pageMetadata } from "@/lib/seo";
import "@/styles/doctors.css";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Our Doctors",
    description:
      "Meet the clinical team of dental, skin, hair, and PMU specialists at Aesthédent Clinic in Old Town, Bhubaneswar.",
    path: "/doctors",
    ogAlt: "Aesthédent Clinic clinical team in Old Town, Bhubaneswar",
  }),
  // Keep /doctors out of search indexes until placeholder profiles (Doctors 02–05) are replaced with verified details.
  robots: {
    index: false,
    follow: true,
  },
};

export default function DoctorsPage() {
  return (
    <>
      <SiteHeader label="Doctors" theme="light" showProgress />
      <DoctorsDirectory />
    </>
  );
}
