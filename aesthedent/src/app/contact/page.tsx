import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import ContactHub from "@/components/contact/ContactHub";
import { pageMetadata } from "@/lib/seo";
import "@/styles/contact.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Appointments",
  description:
    "Book an appointment or get directions to Aesthédent Clinic in Old Town, Bhubaneswar. Open 9:30 AM – 1:30 PM & 4:30 PM – 8:30 PM (closed Thursdays).",
  path: "/contact",
  ogAlt: "Contact and book an appointment at Aesthédent Clinic, Old Town, Bhubaneswar",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader label="Contact" theme="light" showProgress />
      <ContactHub />
    </>
  );
}
