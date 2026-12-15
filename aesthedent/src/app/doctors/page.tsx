import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import DoctorsDirectory from "@/components/doctors/DoctorsDirectory";
import "@/styles/doctors.css";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the clinical team of dental, skin, hair, and PMU specialists at Aesthédent Clinic in Old Town, Bhubaneswar.",
};

export default function DoctorsPage() {
  return (
    <>
      <SiteHeader label="Doctors" theme="light" showProgress />
      <DoctorsDirectory />
    </>
  );
}
