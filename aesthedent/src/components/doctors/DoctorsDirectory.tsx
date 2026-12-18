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
import { trackCallClick } from "@/lib/analytics";

type ClinicalFocus =
  | "All"
  | "Dentistry"
  | "Orthodontics"
  | "Endodontics"
  | "Oral Surgery";

interface DoctorProfile {
  id: string;
  index: string;
  name: string;
  focus: Exclude<ClinicalFocus, "All">;
  tagLabel: string;
  designation: string;
  websiteRole?: string;
  qualifications?: string;
  specialization?: string;
  experience?: string;
  achievement?: string;
  associations?: readonly string[];
  summary: string;
  image: string;
  alt: string;
}

const DOCTORS: readonly DoctorProfile[] = [
  {
    id: "doc-1",
    index: "01",
    name: "Dr. Manisha Mohanty",
    focus: "Dentistry",
    tagLabel: "Founder & Clinic Head",
    designation: "Dentist",
    websiteRole: "Lead Clinician · Founder & Clinic Head",
    qualifications: "BDS, MPH, FMC, FAD",
    experience: "10+ Years",
    achievement: "Gold Medalist",
    summary:
      "Founder and Clinic Head at Aesthédent Clinic with over 10 years of clinical experience, leading patient care with a calm, structured, and detail-oriented approach.",
    image: "/images/doctors/dr-manisha-hero.webp",
    alt: "Dr. Manisha Mohanty — Dentist, Founder and Clinic Head at Aesthédent Clinic",
  },
  {
    id: "doc-2",
    index: "02",
    name: "Dr. Kanhyalal Prasad",
    focus: "Orthodontics",
    tagLabel: "Orthodontics",
    designation: "Consultant Orthodontist & Dentofacial Orthopedist",
    qualifications: "MDS",
    specialization: "Orthodontics and Dentofacial Orthopedics",
    experience: "10+ Years",
    associations: [
      "Previously associated with Kalinga Institute of Dental Sciences (KIDS)",
      "Formerly worked at Kalinga International, Kenya",
      "Currently associated with Hi-Tech Medical College, Rourkela",
    ],
    summary:
      "Consultant Orthodontist & Dentofacial Orthopedist with 10+ years of experience in orthodontic alignment and dentofacial orthopedics across academic and clinical institutions.",
    image: "/images/doctors/doc-1-pure.webp",
    alt: "Dr. Kanhyalal Prasad — Consultant Orthodontist & Dentofacial Orthopedist",
  },
  {
    id: "doc-3",
    index: "03",
    name: "Dr. Sashwati Panda",
    focus: "Endodontics",
    tagLabel: "Endodontics",
    designation: "Consultant Endodontist & Conservative Dentist",
    qualifications: "BDS, MDS",
    specialization: "Conservative Dentistry and Endodontics",
    experience: "5+ Years",
    associations: ["Previously associated with Hi-Tech"],
    summary:
      "Consultant Endodontist & Conservative Dentist with 5+ years of experience focused on conservative tooth preservation and endodontic care.",
    image: "/images/doctors/doc-2-pure.webp",
    alt: "Dr. Sashwati Panda — Consultant Endodontist & Conservative Dentist",
  },
  {
    id: "doc-4",
    index: "04",
    name: "Dr. Waseem Mohammed Ullah",
    focus: "Oral Surgery",
    tagLabel: "Oral & Maxillofacial Surgery",
    designation: "Consultant Oral & Maxillofacial Surgeon",
    qualifications: "BDS, MDS",
    specialization: "Oral and Maxillofacial Surgery",
    experience: "10+ Years",
    summary:
      "Consultant Oral & Maxillofacial Surgeon with 10+ years of experience managing surgical dental and maxillofacial procedures with clinical precision.",
    image: "/images/doctors/doc-3-pure.webp",
    alt: "Dr. Waseem Mohammed Ullah — Consultant Oral & Maxillofacial Surgeon",
  },
  {
    id: "doc-5",
    index: "05",
    name: "Dr. Priyadarshini Biswal",
    focus: "Dentistry",
    tagLabel: "Dental Care",
    designation: "Dentist",
    websiteRole: "Dental Care Professional",
    summary:
      "Dentist and Dental Care Professional supporting daily consultations and patient-focused dental care at Aesthédent Clinic.",
    image: "/images/doctors/doc-4-pure.webp",
    alt: "Dr. Priyadarshini Biswal — Dentist at Aesthédent Clinic",
  },
];

const LEAD_DOCTOR = DOCTORS[0];

const FILTERS: readonly ClinicalFocus[] = [
  "All",
  "Dentistry",
  "Orthodontics",
  "Endodontics",
  "Oral Surgery",
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function DoctorsDirectory() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<ClinicalFocus>("All");
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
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
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.focus === filter);

  useEffect(() => {
    if (!selectedDoctor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoctor(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDoctor]);

  return (
    <main id="main" className="doc-page">
      {/* 1. Layered Editorial Team Banner + Specialty Filter Bar */}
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
                  Five dental clinicians and specialists working together at Aesthédent
                  Clinic in Bhubaneswar — planned around clarity, comfort, and precision.
                </p>

                <div className="doc-hero__meta">
                  <div className="doc-hero__badge">
                    <Stethoscope size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>5 Clinicians · Dental &amp; Aesthetic Care</span>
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
                    loading="eager"
                    fetchPriority="low"
                    className="doc-hero__logo-img"
                  />
                </motion.div>

                <motion.div
                  className="doc-hero__cutout-wrap"
                  style={reduceMotion ? undefined : { x: teamX, y: teamY }}
                >
                  <Image
                    src="/images/doctors/team-banner-pure.webp"
                    alt="Aesthédent Clinic clinical team"
                    width={1727}
                    height={911}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 899px) 92vw, 680px"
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

          <div className="doc-filters" aria-label="Filter doctors by clinical specialty">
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
              Showing {visibleDoctors.length} clinician
              {visibleDoctors.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured Doctor — Lead Clinician Spotlight */}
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
              <span className="doc-tag">
                Doctor {LEAD_DOCTOR.index} · {LEAD_DOCTOR.websiteRole}
              </span>
              <h2 id="lead-doctor-heading" className="doc-spotlight__name">
                {LEAD_DOCTOR.name}
              </h2>
              <p className="doc-spotlight__role">{LEAD_DOCTOR.designation}</p>

              <div className="doc-meta-row">
                {LEAD_DOCTOR.qualifications ? (
                  <span className="doc-meta-chip">{LEAD_DOCTOR.qualifications}</span>
                ) : null}
                {LEAD_DOCTOR.experience ? (
                  <span className="doc-meta-chip">{LEAD_DOCTOR.experience} Experience</span>
                ) : null}
                {LEAD_DOCTOR.achievement ? (
                  <span className="doc-meta-chip">{LEAD_DOCTOR.achievement}</span>
                ) : null}
              </div>

              <div className="doc-info-box">
                <p className="doc-info-box__label">Lead Clinician Profile</p>
                <p className="doc-info-box__text">{LEAD_DOCTOR.summary}</p>
              </div>

              <div className="doc-actions">
                <a
                  href={CLINIC.bookingHref}
                  className="doc-btn-primary"
                  onClick={() => trackCallClick("doctors_spotlight")}
                >
                  <Calendar size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Book Consultation</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="doc-btn-secondary"
                  onClick={() => setSelectedDoctor(LEAD_DOCTOR)}
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Complete Clinical Team Grid (Doctors 01–05) */}
      <section className="doc-grid-section" aria-labelledby="team-grid-heading">
        <div className="doc-shell">
          <div className="doc-section-head">
            <div>
              <p className="doc-section-eyebrow">Clinical Team</p>
              <h2 id="team-grid-heading" className="doc-section-title">
                Our dental <em>clinicians &amp; specialists.</em>
              </h2>
            </div>
          </div>

          <div className="doc-grid">
            {visibleDoctors.map((doc) => (
              <article key={doc.id} className="doc-card">
                <div className="doc-card__stage" data-dept={doc.focus}>
                  <span className="doc-card__index">{doc.index}</span>
                  <Image
                    src={doc.image}
                    alt={doc.alt}
                    width={760}
                    height={1140}
                    sizes="(max-width: 560px) 84vw, (max-width: 1120px) 38vw, 290px"
                    className="doc-card__img"
                  />
                </div>

                <div className="doc-card__body">
                  <span className="doc-tag">{doc.tagLabel}</span>
                  <h3 className="doc-card__name">{doc.name}</h3>
                  <p className="doc-card__role">{doc.designation}</p>

                  {doc.qualifications || doc.experience || doc.specialization ? (
                    <div className="doc-meta-row" style={{ marginTop: "0.45rem" }}>
                      {doc.qualifications ? (
                        <span className="doc-meta-chip">{doc.qualifications}</span>
                      ) : null}
                      {doc.experience ? (
                        <span className="doc-meta-chip">{doc.experience}</span>
                      ) : null}
                    </div>
                  ) : null}

                  <p className="doc-card__info">
                    {doc.specialization ? `${doc.specialization}. ` : ""}
                    {doc.summary}
                  </p>

                  <button
                    type="button"
                    className="doc-card__btn"
                    onClick={() => setSelectedDoctor(doc)}
                  >
                    <span>View Profile</span>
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
                    role: "Care Assistant",
                    img: "/images/doctors/nurse-2-hd.webp",
                    alt: "Patient care assistant",
                  },
                  {
                    role: "Lab Assistant",
                    img: "/images/doctors/receptionist-hd.webp",
                    alt: "Clinical lab assistant",
                  },
                  {
                    role: "Clinical Nurse",
                    img: "/images/doctors/nurse-1-hd.webp",
                    alt: "Clinical nursing team member",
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
                <a
                  href={CLINIC.bookingHref}
                  className="doc-btn-primary"
                  onClick={() => trackCallClick("doctors_support")}
                >
                  <span>Book Appointment</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href={CLINIC.phone.primaryHref}
                  className="doc-btn-secondary"
                  onClick={() => trackCallClick("doctors_support_phone")}
                >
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
              aria-label={selectedDoctor.name}
              initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduceMotion ? 0.12 : 0.34, ease: EASE }}
            >
              <div className="doc-drawer__head">
                <span className="doc-tag">
                  Doctor {selectedDoctor.index} · {selectedDoctor.tagLabel}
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
                  {selectedDoctor.name}
                </h3>
                <p className="doc-spotlight__role" style={{ marginTop: "0.25rem" }}>
                  {selectedDoctor.designation}
                  {selectedDoctor.websiteRole ? ` · ${selectedDoctor.websiteRole}` : ""}
                </p>
              </div>

              {selectedDoctor.qualifications ||
              selectedDoctor.experience ||
              selectedDoctor.achievement ? (
                <div className="doc-meta-row">
                  {selectedDoctor.qualifications ? (
                    <span className="doc-meta-chip">{selectedDoctor.qualifications}</span>
                  ) : null}
                  {selectedDoctor.experience ? (
                    <span className="doc-meta-chip">
                      {selectedDoctor.experience} Experience
                    </span>
                  ) : null}
                  {selectedDoctor.achievement ? (
                    <span className="doc-meta-chip">{selectedDoctor.achievement}</span>
                  ) : null}
                </div>
              ) : null}

              {selectedDoctor.specialization ? (
                <div className="doc-info-box">
                  <p className="doc-info-box__label">Specialization</p>
                  <p className="doc-info-box__text">{selectedDoctor.specialization}</p>
                </div>
              ) : null}

              <div className="doc-info-box">
                <p className="doc-info-box__label">Professional Introduction</p>
                <p className="doc-info-box__text">{selectedDoctor.summary}</p>
              </div>

              {selectedDoctor.associations?.length ? (
                <div>
                  <p className="doc-info-box__label" style={{ marginBottom: "0.45rem" }}>
                    Professional Experience &amp; Associations
                  </p>
                  <ul className="doc-drawer__list">
                    {selectedDoctor.associations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="doc-actions" style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                <a
                  href={CLINIC.bookingHref}
                  className="doc-btn-primary"
                  onClick={() => trackCallClick("doctors_drawer")}
                >
                  <span>Book Consultation</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href={CLINIC.phone.primaryHref}
                  className="doc-btn-secondary"
                  onClick={() => trackCallClick("doctors_drawer_phone")}
                >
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
