"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Calendar, MapPin, Phone, Stethoscope, X } from "lucide-react";
import { CLINIC } from "@/lib/clinic";

type Department = "All" | "Dental" | "Skin" | "Hair" | "PMU";

interface DoctorSlot {
  id: string;
  index: string;
  namePlaceholder: string;
  department: Exclude<Department, "All">;
  rolePlaceholder: string;
  credentialsPlaceholder: string;
  experiencePlaceholder: string;
  bioPlaceholder: string;
  highlightsPlaceholder: readonly string[];
  image: string;
  alt: string;
}

const LEAD_DOCTOR: DoctorSlot = {
  id: "doc-lead",
  index: "01",
  namePlaceholder: "Doctor 01 — Name Placeholder",
  department: "Dental",
  rolePlaceholder: "Lead Clinician & Role Placeholder",
  credentialsPlaceholder: "Qualifications / Degrees Placeholder",
  experiencePlaceholder: "Experience Placeholder",
  bioPlaceholder:
    "Information space: Clinical philosophy, aesthetic & restorative focus, and key patient care notes will be added here.",
  highlightsPlaceholder: [
    "Key Achievement / Fellowship Placeholder",
    "Primary Clinical Focus Placeholder",
    "Languages Spoken Placeholder",
  ],
  image: "/images/doctors/dr-manisha-hero.webp",
  alt: "Lead clinician portrait",
};

const TEAM_DOCTORS: readonly DoctorSlot[] = [
  {
    id: "doc-2",
    index: "02",
    namePlaceholder: "Doctor 02 — Name Placeholder",
    department: "Dental",
    rolePlaceholder: "Specialty / Role Placeholder",
    credentialsPlaceholder: "Qualifications Placeholder",
    experiencePlaceholder: "Experience Placeholder",
    bioPlaceholder:
      "Information space: Specialist background, treatments handled, and clinical experience notes will appear here.",
    highlightsPlaceholder: [
      "Qualifications & Registration Placeholder",
      "Core Procedures Placeholder",
      "Clinical Affiliations Placeholder",
    ],
    image: "/images/doctors/doc-1-pure.webp",
    alt: "Doctor 02 portrait",
  },
  {
    id: "doc-3",
    index: "03",
    namePlaceholder: "Doctor 03 — Name Placeholder",
    department: "Skin",
    rolePlaceholder: "Specialty / Role Placeholder",
    credentialsPlaceholder: "Qualifications Placeholder",
    experiencePlaceholder: "Experience Placeholder",
    bioPlaceholder:
      "Information space: Specialist background, treatments handled, and clinical experience notes will appear here.",
    highlightsPlaceholder: [
      "Qualifications & Registration Placeholder",
      "Core Procedures Placeholder",
      "Clinical Affiliations Placeholder",
    ],
    image: "/images/doctors/doc-2-pure.webp",
    alt: "Doctor 03 portrait",
  },
  {
    id: "doc-4",
    index: "04",
    namePlaceholder: "Doctor 04 — Name Placeholder",
    department: "Hair",
    rolePlaceholder: "Specialty / Role Placeholder",
    credentialsPlaceholder: "Qualifications Placeholder",
    experiencePlaceholder: "Experience Placeholder",
    bioPlaceholder:
      "Information space: Specialist background, treatments handled, and clinical experience notes will appear here.",
    highlightsPlaceholder: [
      "Qualifications & Registration Placeholder",
      "Core Procedures Placeholder",
      "Clinical Affiliations Placeholder",
    ],
    image: "/images/doctors/doc-3-pure.webp",
    alt: "Doctor 04 portrait",
  },
  {
    id: "doc-5",
    index: "05",
    namePlaceholder: "Doctor 05 — Name Placeholder",
    department: "PMU",
    rolePlaceholder: "Specialty / Role Placeholder",
    credentialsPlaceholder: "Qualifications Placeholder",
    experiencePlaceholder: "Experience Placeholder",
    bioPlaceholder:
      "Information space: Specialist background, treatments handled, and clinical experience notes will appear here.",
    highlightsPlaceholder: [
      "Qualifications & Registration Placeholder",
      "Core Procedures Placeholder",
      "Clinical Affiliations Placeholder",
    ],
    image: "/images/doctors/doc-4-pure.webp",
    alt: "Doctor 05 portrait",
  },
];

const FILTERS: readonly Department[] = ["All", "Dental", "Skin", "Hair", "PMU"];
const EASE = [0.16, 1, 0.3, 1] as const;

export default function DoctorsDirectory() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Department>("All");
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorSlot | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const canHoverRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  const wedgeX = useTransform(springX, (v) => v * -10);
  const haloX = useTransform(springX, (v) => v * 8);
  const haloY = useTransform(springY, (v) => v * 6);
  const teamX = useTransform(springX, (v) => v * 14);
  const teamY = useTransform(springY, (v) => v * 8);
  const tagX = useTransform(springX, (v) => v * 22);
  const tagY = useTransform(springY, (v) => v * 14);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      canHoverRef.current = finePointer.matches && !reduceMotion;
    };
    sync();
    finePointer.addEventListener("change", sync);
    return () => finePointer.removeEventListener("change", sync);
  }, [reduceMotion]);

  function handleBannerMove(e: PointerEvent<HTMLDivElement>) {
    if (!canHoverRef.current || !bannerRef.current) return;
    const rect = bannerRef.current.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  function handleBannerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const visibleDoctors =
    filter === "All"
      ? TEAM_DOCTORS
      : TEAM_DOCTORS.filter((doc) => doc.department === filter);

  useEffect(() => {
    if (!selectedDoctor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoctor(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDoctor]);

  return (
    <main className="doc-page">
      {/* 1. Layered Editorial Team Banner + Department Filter Bar */}
      <section className="doc-hero">
        <div className="doc-shell">
          <div
            ref={bannerRef}
            className="doc-hero__banner"
            onPointerMove={handleBannerMove}
            onPointerLeave={handleBannerLeave}
          >
            <motion.div
              className="doc-hero__wedge"
              style={reduceMotion ? undefined : { x: wedgeX }}
              aria-hidden="true"
            />

            <div className="doc-hero__grid">
              <div className="doc-hero__copy">
                <p className="doc-hero__eyebrow">Our Clinical Team · Old Town</p>
                <h1 className="doc-hero__title">
                  Specialists behind <em>every calm visit.</em>
                </h1>
                <p className="doc-hero__sub">
                  Dental, skin, hair, and PMU clinicians working together under one roof
                  in Bhubaneswar — planned around clarity, comfort, and precision.
                </p>

                <div className="doc-hero__meta">
                  <div className="doc-hero__badge">
                    <Stethoscope size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>5 Clinicians · 4 Care Wings</span>
                  </div>
                </div>
              </div>

              <div className="doc-hero__stage">
                <motion.div
                  className="doc-hero__halo"
                  style={reduceMotion ? undefined : { x: haloX, y: haloY }}
                  aria-hidden="true"
                />

                <motion.div
                  className="doc-hero__logo-bg"
                  style={reduceMotion ? undefined : { x: haloX, y: haloY }}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/logo/aesthedent-mark.png"
                    alt=""
                    width={420}
                    height={420}
                    sizes="(max-width: 899px) 220px, 340px"
                    className="doc-hero__logo-img"
                  />
                </motion.div>

                <motion.div
                  className="doc-hero__cutout-wrap"
                  initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0.1 : 0.7, ease: EASE }}
                  style={reduceMotion ? undefined : { x: teamX, y: teamY }}
                >
                  <Image
                    src="/images/doctors/team-banner-pure.webp"
                    alt="Aesthédent Clinic clinical team"
                    width={1727}
                    height={911}
                    priority
                    sizes="(max-width: 899px) 96vw, 760px"
                    className="doc-hero__img"
                  />
                </motion.div>

                <motion.div
                  className="doc-hero__float"
                  style={reduceMotion ? undefined : { x: tagX, y: tagY }}
                >
                  <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>Old Town · Bhubaneswar</span>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="doc-filters" aria-label="Filter doctors by department">
            <div className="doc-filters__pills" role="tablist">
              {FILTERS.map((dept) => {
                const active = filter === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`doc-filter-pill${active ? " is-active" : ""}`}
                    onClick={() => setFilter(dept)}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
            <p className="doc-filters__count">
              Showing {visibleDoctors.length + 1} clinician
              {visibleDoctors.length + 1 === 1 ? "" : "s"}
            </p>
          </div>
        </div>
      </section>

      {/* 2. First Doctor — Lead Clinician Spotlight */}
      <section className="doc-spotlight" aria-labelledby="lead-doctor-heading">
        <div className="doc-shell">
          <div className="doc-spotlight__card">
            <div className="doc-spotlight__media">
              <span className="doc-spotlight__aura" aria-hidden="true" />
              <span className="doc-spotlight__halo doc-spotlight__halo--outer" aria-hidden="true" />
              <span className="doc-spotlight__halo" aria-hidden="true" />
              <Image
                src={LEAD_DOCTOR.image}
                alt={LEAD_DOCTOR.alt}
                width={682}
                height={1024}
                sizes="(max-width: 820px) 90vw, 440px"
                className="doc-spotlight__img"
              />
            </div>

            <div className="doc-spotlight__body">
              <span className="doc-tag">Doctor {LEAD_DOCTOR.index} · Lead Clinician</span>
              <h2 id="lead-doctor-heading" className="doc-spotlight__name">
                {LEAD_DOCTOR.namePlaceholder}
              </h2>
              <p className="doc-spotlight__role">{LEAD_DOCTOR.rolePlaceholder}</p>

              <div className="doc-meta-row">
                <span className="doc-meta-chip">{LEAD_DOCTOR.credentialsPlaceholder}</span>
                <span className="doc-meta-chip">{LEAD_DOCTOR.experiencePlaceholder}</span>
              </div>

              <div className="doc-info-box">
                <p className="doc-info-box__label">Doctor Information Space</p>
                <p className="doc-info-box__text">{LEAD_DOCTOR.bioPlaceholder}</p>
              </div>

              <div className="doc-actions">
                <a href={CLINIC.bookingHref} className="doc-btn-primary">
                  <Calendar size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Book Consultation</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="doc-btn-secondary"
                  onClick={() => setSelectedDoctor(LEAD_DOCTOR)}
                >
                  View Profile Space
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Associate & Specialist Team Grid */}
      <section className="doc-grid-section" aria-labelledby="team-grid-heading">
        <div className="doc-shell">
          <div className="doc-section-head">
            <div>
              <p className="doc-section-eyebrow">Clinical Team</p>
              <h2 id="team-grid-heading" className="doc-section-title">
                Aesthetic &amp; dental <em>specialists.</em>
              </h2>
            </div>
          </div>

          <div className="doc-grid">
            {visibleDoctors.map((doc) => (
              <article key={doc.id} className="doc-card">
                <div className="doc-card__stage" data-dept={doc.department}>
                  <span className="doc-card__index">{doc.index}</span>
                  <Image
                    src={doc.image}
                    alt={doc.alt}
                    width={760}
                    height={1140}
                    sizes="(max-width: 560px) 92vw, (max-width: 1120px) 46vw, 310px"
                    className="doc-card__img"
                  />
                </div>

                <div className="doc-card__body">
                  <span className="doc-tag">{doc.department}</span>
                  <h3 className="doc-card__name">{doc.namePlaceholder}</h3>
                  <p className="doc-card__role">{doc.rolePlaceholder}</p>
                  <p className="doc-card__info">{doc.bioPlaceholder}</p>
                  <button
                    type="button"
                    className="doc-card__btn"
                    onClick={() => setSelectedDoctor(doc)}
                  >
                    <span>View Profile &amp; Info Space</span>
                    <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clinic Support & Helping Team Band */}
      <section className="doc-support" aria-labelledby="helping-team-heading">
        <div className="doc-shell">
          <div className="doc-support__card">
            <div className="doc-support__stage">
              <Image
                src="/images/doctors/helping-team.webp"
                alt="Aesthédent nursing and patient care support team"
                width={1200}
                height={800}
                sizes="(max-width: 820px) 92vw, 620px"
                className="doc-support__img"
              />
            </div>

            <div className="doc-support__copy">
              <p className="doc-section-eyebrow">Patient Care &amp; Nursing Desk</p>
              <h2 id="helping-team-heading" className="doc-section-title">
                Supported by a <em>calm care team.</em>
              </h2>
              <p>
                From scheduling your consultation and sterilization protocols to post-visit
                guidance, our nursing and front-desk team keeps every appointment unhurried
                and organized.
              </p>

              <div className="doc-support__strip" aria-label="Care support members">
                {[
                  {
                    role: "Clinical Nurse",
                    img: "/images/doctors/nurse-1-hd.webp",
                    alt: "Clinical nursing team member",
                  },
                  {
                    role: "Care Assistant",
                    img: "/images/doctors/nurse-2-hd.webp",
                    alt: "Patient care assistant",
                  },
                  {
                    role: "Front Desk",
                    img: "/images/doctors/receptionist-hd.webp",
                    alt: "Clinic front-desk coordinator",
                  },
                ].map((member) => (
                  <div key={member.role} className="doc-support__member">
                    <div className="doc-support__avatar">
                      <Image
                        src={member.img}
                        alt={member.alt}
                        width={400}
                        height={600}
                        sizes="(max-width: 768px) 160px, 240px"
                        quality={88}
                        className="doc-support__avatar-img"
                      />
                    </div>
                    <span>{member.role}</span>
                  </div>
                ))}
              </div>

              <div className="doc-actions" style={{ marginTop: "1.35rem" }}>
                <a href={CLINIC.bookingHref} className="doc-btn-primary">
                  <span>Book Appointment</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a href={CLINIC.phone.primaryHref} className="doc-btn-secondary">
                  <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{CLINIC.phone.primaryDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Slide-Over Profile Drawer */}
      <AnimatePresence>
        {selectedDoctor ? (
          <motion.div
            key="doc-drawer-backdrop"
            className="doc-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.24, ease: EASE }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedDoctor(null);
            }}
          >
            <motion.aside
              className="doc-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={selectedDoctor.namePlaceholder}
              initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduceMotion ? 0.12 : 0.34, ease: EASE }}
            >
              <div className="doc-drawer__head">
                <span className="doc-tag">
                  Doctor {selectedDoctor.index} · {selectedDoctor.department}
                </span>
                <button
                  type="button"
                  className="doc-drawer__close"
                  onClick={() => setSelectedDoctor(null)}
                  aria-label="Close doctor profile"
                >
                  <X size={18} strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>

              <div className="doc-drawer__media">
                <Image
                  src={selectedDoctor.image}
                  alt={selectedDoctor.alt}
                  width={682}
                  height={1024}
                  sizes="420px"
                  className="doc-drawer__img"
                />
              </div>

              <div>
                <h3 className="doc-spotlight__name" style={{ fontSize: "1.65rem" }}>
                  {selectedDoctor.namePlaceholder}
                </h3>
                <p className="doc-spotlight__role" style={{ marginTop: "0.25rem" }}>
                  {selectedDoctor.rolePlaceholder}
                </p>
              </div>

              <div className="doc-meta-row">
                <span className="doc-meta-chip">{selectedDoctor.credentialsPlaceholder}</span>
                <span className="doc-meta-chip">{selectedDoctor.experiencePlaceholder}</span>
              </div>

              <div className="doc-info-box">
                <p className="doc-info-box__label">Full Profile Information Space</p>
                <p className="doc-info-box__text">{selectedDoctor.bioPlaceholder}</p>
              </div>

              <div>
                <p className="doc-info-box__label" style={{ marginBottom: "0.45rem" }}>
                  Credentials &amp; Focus Slots
                </p>
                <ul className="doc-drawer__list">
                  {selectedDoctor.highlightsPlaceholder.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="doc-actions" style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                <a href={CLINIC.bookingHref} className="doc-btn-primary">
                  <span>Book Consultation</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a href={CLINIC.phone.primaryHref} className="doc-btn-secondary">
                  <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
