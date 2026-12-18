import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import DoctorsDirectory from "@/components/doctors/DoctorsDirectory";
import { pageMetadata } from "@/lib/seo";
import "@/styles/doctors.css";

export const metadata: Metadata = pageMetadata({
  title: "Our Doctors",
  description:
    "Meet Dr. Manisha Mohanty, Dr. Kanhyalal Prasad, Dr. Sashwati Panda, Dr. Waseem Mohammed Ullah, and Dr. Priyadarshini Biswal at Aesthédent Clinic in Old Town, Bhubaneswar.",
  path: "/doctors",
  ogAlt: "Aesthédent Clinic clinical team in Old Town, Bhubaneswar",
});

export default function DoctorsPage() {
  return (
    <>
      <SiteHeader label="Doctors" theme="light" showProgress />
      <DoctorsDirectory />
    </>
  );
}
