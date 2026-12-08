import type { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { CLINIC } from "./clinic";

/**
 * The clinic's confirmed doctors. Dr. Manisha Mohanty is the owner and the
 * only member with a portrait; Dr. Shaswatee Panda is text-only by request.
 */
export const CLINIC_TEAM: LanyardMember[] = [
  {
    id: "manisha-mohanty",
    name: "Dr. Manisha Mohanty",
    badgeName: "Manisha Mohanty",
    role: "Founder · Dental Surgeon & Aesthetician",
    team: "AESTHÉDENT · DENTAL",
    image: "/images/doctors/dr-manisha.webp",
    imagePosition: "50% 10%",
    bio: "A dentist by profession and an aesthetician by heart. BDS from Siksha 'O' Anusandhan University, a Gold Medal in MPH from AIPH University, FMC & FAD from ILAMED Germany, and PMU certified — with a decade-old practice behind her.",
    tags: ["10+ years", "Regd. 1307(A)", "BDS · MPH · FMC · FAD"],
    links: [{ label: "Call the clinic", href: CLINIC.phone.primaryHref }],
    tone: 1,
    drop: 6,
  },
  {
    id: "shaswatee-panda",
    name: "Dr. Shaswatee Panda",
    badgeName: "Shaswatee Panda",
    role: "Endodontist",
    team: "AESTHÉDENT · DENTAL",
    bio: "Master's in Conservative Dentistry & Endodontics, with more than five years of experience in endodontic and restorative care.",
    tags: ["5+ years", "Endodontics"],
    links: [{ label: "Call the clinic", href: CLINIC.phone.primaryHref }],
    tone: 2,
    drop: 20,
  },
];
