import type { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { CLINIC } from "./clinic";

/**
 * The clinic's five verified doctors for the interactive lanyard rail on
 * `/our-clinic`, ordered identically to `/doctors`.
 */
export const CLINIC_TEAM: LanyardMember[] = [
  {
    id: "manisha-mohanty",
    name: "Dr. Manisha Mohanty",
    badgeName: "Manisha Mohanty",
    role: "Founder & Clinic Head · Dentist",
    team: "AESTHÉDENT · DENTAL",
    image: "/images/doctors/dr-manisha.webp",
    imagePosition: "50% 100%",
    bio: "Founder & Clinic Head (BDS, MPH Gold Medalist, FMC & FAD) with 10+ years of clinical experience.",
    tags: ["10+ Years", "BDS · MPH · FMC · FAD"],
    links: [
      { label: "View profile", href: "/doctors#lead-doctor-heading" },
      { label: "Call the clinic", href: CLINIC.phone.primaryHref },
    ],
    tone: 1,
    drop: 6,
  },
  {
    id: "kanhyalal-prasad",
    name: "Dr. Kanhyalal Prasad",
    badgeName: "Kanhyalal Prasad",
    role: "Orthodontist & Dentofacial Orthopedist",
    team: "AESTHÉDENT · ORTHODONTICS",
    image: "/images/doctors/doc-1-pure.webp",
    imagePosition: "50% 100%",
    bio: "MDS, 10+ years; associated with KIDS, Kalinga International Kenya & Hi-Tech Rourkela.",
    tags: ["10+ Years", "MDS"],
    links: [
      { label: "View profile", href: "/doctors#doc-2" },
      { label: "Call the clinic", href: CLINIC.phone.primaryHref },
    ],
    tone: 2,
    drop: 18,
  },
  {
    id: "sashwati-panda",
    name: "Dr. Sashwati Panda",
    badgeName: "Sashwati Panda",
    role: "Endodontist & Conservative Dentist",
    team: "AESTHÉDENT · ENDODONTICS",
    image: "/images/doctors/doc-2-pure.webp",
    imagePosition: "50% 100%",
    bio: "BDS, MDS with 5+ years of experience; previously associated with Hi-Tech.",
    tags: ["5+ Years", "BDS · MDS"],
    links: [
      { label: "View profile", href: "/doctors#doc-3" },
      { label: "Call the clinic", href: CLINIC.phone.primaryHref },
    ],
    tone: 3,
    drop: 2,
  },
  {
    id: "waseem-mohammed-ullah",
    name: "Dr. Waseem Mohammed Ullah",
    badgeName: "Waseem M. Ullah",
    role: "Oral & Maxillofacial Surgeon",
    team: "AESTHÉDENT · ORAL SURGERY",
    image: "/images/doctors/doc-3-pure.webp",
    imagePosition: "50% 100%",
    bio: "BDS, MDS with 10+ years of experience in surgical dental & maxillofacial care.",
    tags: ["10+ Years", "BDS · MDS"],
    links: [
      { label: "View profile", href: "/doctors#doc-4" },
      { label: "Call the clinic", href: CLINIC.phone.primaryHref },
    ],
    tone: 4,
    drop: 14,
  },
  {
    id: "priyadarshini-biswal",
    name: "Dr. Priyadarshini Biswal",
    badgeName: "Priyadarshini Biswal",
    role: "Dentist · Dental Care",
    team: "AESTHÉDENT · DENTAL",
    image: "/images/doctors/doc-4-pure.webp",
    imagePosition: "50% 100%",
    bio: "Dentist supporting daily consultations and patient-focused dental care at Aesthédent Clinic.",
    tags: ["Dental Care"],
    links: [
      { label: "View profile", href: "/doctors#doc-5" },
      { label: "Call the clinic", href: CLINIC.phone.primaryHref },
    ],
    tone: 5,
    drop: 8,
  },
];
