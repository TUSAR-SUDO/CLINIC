"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Building2,
  HeartHandshake,
  UserRound,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export interface StandardItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  highlights: string[];
}

/**
 * Every card below restates something confirmed by the clinic: the four
 * specialities, the founder's vision and aim, and her qualifications. No
 * equipment, sterilisation or clinical-outcome claims are made here, because
 * none of them were supplied by the clinic.
 */
export const STANDARDS: StandardItem[] = [
  {
    number: "01",
    title: "Four Specialities, One Roof",
    subtitle: "Dental · Skin · Hair · PMU",
    description:
      "Dental care, skin, hair and permanent makeup share one address in Old Town, Bhubaneswar, with the clinic team in one place.",
    icon: Building2,
    highlights: [
      "18 dental specialisations",
      "Skin, hair and PMU care",
      "One clinic team, one address",
    ],
  },
  {
    number: "02",
    title: "Minimal-Invasion by Design",
    subtitle: "Our vision",
    description:
      "To provide a futuristic approach to therapeutic care with no or minimal invasion, delivering superior results.",
    icon: HeartHandshake,
    highlights: [
      "Futuristic therapeutic approach",
      "No or minimal invasion",
      "Superior results as the goal",
    ],
  },
  {
    number: "03",
    title: "Personalised, One-to-One Care",
    subtitle: "Our aim",
    description:
      "To provide quality-oriented, personalised experiences and create client- and patient-focused holistic wellness with a commitment to excellence.",
    icon: UserRound,
    highlights: [
      "Quality-oriented consultations",
      "Client- and patient-focused",
      "Holistic wellness",
    ],
  },
  {
    number: "04",
    title: "Dentistry and Aesthetics Together",
    subtitle: "Led by Dr. Manisha Mohanty",
    description:
      "Aesthédent is led by a dual-trained founder: BDS, MPH (Gold Medalist), with fellowships in medical cosmetology and aesthetic medicine from ILAMED, Germany.",
    icon: GraduationCap,
    highlights: [
      "BDS · MPH (Gold Medalist)",
      "FMC & FAD — ILAMED, Germany",
      "PMU certified",
    ],
  },
];

export default function ClinicStandards() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="clinic-standards" aria-labelledby="clinic-standards-title">
      <div className="clinic-standards__inner">
        <header className="clinic-standards__head">
          <p className="clinic-standards__eyebrow">Our approach</p>
          <h2 id="clinic-standards-title" className="clinic-standards__title">
            The way we <em>practise.</em>
          </h2>
          <p className="clinic-standards__lede">
            Four specialities under one roof, a minimal-invasion philosophy, and care planned
            around the person in front of us.
          </p>
        </header>

        <div className="clinic-standards__grid">
          {STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                className="clinic-standards__card"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={
                  reduceMotion
                    ? { duration: 0.2 }
                    : { duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }
                }
              >
                <div className="clinic-standards__card-top">
                  <span className="clinic-standards__card-num">{item.number}</span>
                  <span className="clinic-standards__card-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="clinic-standards__card-body">
                  <h3 className="clinic-standards__card-title">{item.title}</h3>
                  <p className="clinic-standards__card-subtitle">{item.subtitle}</p>
                  <p className="clinic-standards__card-desc">{item.description}</p>
                </div>

                <ul className="clinic-standards__card-list" aria-label="Key highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={13} strokeWidth={2} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
