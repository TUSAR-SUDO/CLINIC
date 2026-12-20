"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { CLINIC } from "@/lib/clinic";

const LEAD_DENTIST = CLINIC.doctors[0];
const EASE = [0.16, 1, 0.3, 1] as const;

export default function MeetDentists() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="dentists"
      className="dentists-section"
      aria-labelledby="dentists-title"
    >
      <div className="dentists-section__container">
        <div className="dentists-section__header">
          <Reveal>
            <h2 className="dentists-section__kicker" id="dentists-title">
              MEET YOUR
              <br />
              DENTIST
            </h2>
          </Reveal>
        </div>

        <div className="dentists-section__list">
          <motion.article
            className="dentist-card"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.7,
              ease: EASE,
            }}
            whileHover={reduceMotion ? undefined : { y: -3 }}
          >
            <Link
              href="/doctors#lead-doctor-heading"
              className="dentist-card__link"
              aria-label={`View ${LEAD_DENTIST.name}'s profile`}
            >
              {LEAD_DENTIST.avatar && (
                <div className="dentist-card__avatar-wrap">
                  <Image
                    src={LEAD_DENTIST.avatar}
                    alt={LEAD_DENTIST.name}
                    width={64}
                    height={64}
                    className="dentist-card__avatar"
                    style={{ objectPosition: LEAD_DENTIST.imagePosition ?? "50% 20%" }}
                  />
                </div>
              )}

              <div className="dentist-card__info">
                <h3 className="dentist-card__name">{LEAD_DENTIST.name}</h3>
              </div>

              <span className="dentist-card__action" aria-hidden="true">
                <ArrowRight size={15} strokeWidth={1.8} />
              </span>
            </Link>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
