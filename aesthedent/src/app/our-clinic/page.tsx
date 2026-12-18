import type { Metadata } from "next";
import { Building2, HeartHandshake, UserRound, MapPin } from "lucide-react";
import SpecialtyHeader from "@/components/specialty/SpecialtyHeader";
import TeamRailLazy from "@/components/clinic/TeamRailLazy";
import ClinicStandards from "@/components/clinic/ClinicStandards";
import ClinicHeroBackdrop from "@/components/clinic/ClinicHeroBackdrop";
import BrandMarkTile from "@/components/clinic/BrandMarkTile";
import "@/styles/our-clinic.css";
import "@/styles/clinic-content.css";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_TEAM } from "@/lib/team";
import {
  CLINIC_NODE_ID,
  DOCTOR_NODE_IDS,
  WEBSITE_NODE_ID,
  breadcrumbNode,
  graph,
  pageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const title = "Our Clinic & Doctors — Dr. Manisha Mohanty";
const description =
  "Meet Dr. Manisha Mohanty (BDS, MPH Gold Medalist, FMC & FAD) and our five-doctor dental & aesthetic clinical team at Aesthédent, Old Town, Bhubaneswar.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/our-clinic",
  ogAlt: "The clinic and doctors at Aesthédent, Old Town, Bhubaneswar",
  keywords: [
    "Dr. Manisha Mohanty",
    "Dr. Kanhyalal Prasad",
    "Dr. Sashwati Panda",
    "Dr. Waseem Mohammed Ullah",
    "Dr. Priyadarshini Biswal",
    "dentist Bhubaneswar",
    "aesthetic clinic Old Town Bhubaneswar",
    "Aesthédent clinic",
  ],
});

/** Ties the page to both Physician entities declared in the root layout. */
const ourClinicLd = graph([
  {
    "@type": "AboutPage",
    "@id": `${SITE_URL}/our-clinic#page`,
    url: `${SITE_URL}/our-clinic`,
    name: "Our clinic and doctors",
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_NODE_ID },
    about: { "@id": CLINIC_NODE_ID },
    mainEntity: DOCTOR_NODE_IDS.map((id) => ({ "@id": id })),
  },
  breadcrumbNode([
    { name: "Home", path: "/" },
    { name: "Our clinic", path: "/our-clinic" },
  ]),
]);

export default function OurClinicPage() {
  return (
    <div className="our-clinic">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(ourClinicLd) }}
      />
      <SpecialtyHeader label="Our clinic" activeIndex={4} theme="light" />

      <main id="main">
        {/* Hero */}
        <section className="our-clinic__hero">
          <ClinicHeroBackdrop />

          <div className="our-clinic__hero-inner">
            <p className="our-clinic__eyebrow">Old Town · Bhubaneswar</p>
            <h1 className="our-clinic__title">
              Our clinic,
              <br />
              <em>our members.</em>
            </h1>
            <p className="our-clinic__lede">
              Dental, skin, hair and PMU care under one roof — and a dedicated clinical team
              that keeps the entire visit unhurried, reassuring, and personal from the first hello
              to aftercare.
            </p>

            <ul className="our-clinic__trust-strip" aria-label="Clinic at a glance">
              <li className="our-clinic__trust-pill">
                <Building2 size={14} aria-hidden="true" />
                <span>4 Specialities Under One Roof</span>
              </li>
              <li className="our-clinic__trust-pill">
                <HeartHandshake size={14} aria-hidden="true" />
                <span>Minimal-Invasion Approach</span>
              </li>
              <li className="our-clinic__trust-pill">
                <UserRound size={14} aria-hidden="true" />
                <span>Personalised, One-to-One Care</span>
              </li>
              <li className="our-clinic__trust-pill">
                <MapPin size={14} aria-hidden="true" />
                <span>Old Town, Bhubaneswar</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Founder note, vision and aim */}
        <section
          className="our-clinic__purpose"
          aria-labelledby="our-clinic-purpose-title"
        >
          <div className="our-clinic__purpose-inner">
            <div className="our-clinic__purpose-head">
              <p className="our-clinic__kicker">Why we are here</p>
              <h2 className="our-clinic__h2" id="our-clinic-purpose-title">
                The expertise you desire, <em>the experience you deserve.</em>
              </h2>
            </div>

            <blockquote className="our-clinic__founder-quote">
              &ldquo;I am a dentist by profession and an aesthetician by heart.&rdquo;
              <cite>Dr. Manisha Mohanty &middot; Founder</cite>
            </blockquote>

            <div className="our-clinic__purpose-grid">
              <article className="our-clinic__purpose-card">
                <h3>Our vision</h3>
                <p>
                  To provide a futuristic approach to therapeutic care with no or
                  minimal invasion, delivering superior results.
                </p>
              </article>
              <article className="our-clinic__purpose-card">
                <h3>Our aim</h3>
                <p>
                  To provide quality-oriented, personalised experiences and create
                  client- and patient-focused holistic wellness with an unwavering
                  commitment to excellence.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Brand reveal: the mark inside a clear glass tile */}
        <section className="our-clinic__mark" aria-labelledby="our-clinic-mark-title">
          <BrandMarkTile className="our-clinic__mark-tile" label={`${CLINIC.name} mark`} />
          <div className="our-clinic__mark-copy">
            <p className="our-clinic__kicker">The mark</p>
            <h2 className="our-clinic__h2" id="our-clinic-mark-title">
              A tooth, <em>a face.</em>
            </h2>
            <p className="our-clinic__mark-text">
              {CLINIC.name} draws one shape for four kinds of care: a tooth that holds a face in
              profile. Click the glass to see it form again.
            </p>
          </div>
        </section>

        {/* 1. Meet the Team (Luminous Lanyard Rail in First Position) */}
        <section
          id="our-clinic-team"
          className="our-clinic__team"
          aria-labelledby="our-clinic-team-title"
        >
          <div className="our-clinic__team-head">
            <div>
              <p className="our-clinic__kicker">Meet the Team</p>
              <h2 className="our-clinic__h2" id="our-clinic-team-title">
                The people behind <em>your care.</em>
              </h2>
            </div>
            <p className="our-clinic__team-copy">
              Our dental surgeons, aesthetic specialists, and clinic team work together under one
              roof. Hover or drag the rail, pull a badge, or flip it to read credentials and background.
            </p>
          </div>

          <TeamRailLazy
            items={CLINIC_TEAM}
            className="our-clinic__rail"
            caption="Hover or swipe the rail, pull a badge, or flip it to read more."
            labels={{
              flip: "Click or press Enter to read the profile",
              back: "Click again or press Esc to turn it back",
              show: "Show",
            }}
          />
        </section>

        {/* 2. How we practise */}
        <ClinicStandards />
      </main>
    </div>
  );
}
