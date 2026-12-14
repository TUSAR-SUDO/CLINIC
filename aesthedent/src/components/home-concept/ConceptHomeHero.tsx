"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { BrandMark } from "@/components/hero/Logo";
import SiteHeader from "@/components/site/SiteHeader";
import { CLINIC, getClinicOpenState, type ClinicOpenState } from "@/lib/clinic";
import { SERVICES, type ServiceId } from "@/lib/services";

const EASE = [0.16, 1, 0.3, 1] as const;

const SERVICE_ROUTES: Record<ServiceId, string> = {
  dental: "/dental",
  skin: "/skin",
  hair: "/hair",
  pmu: "/pmu",
};

export default function ConceptHomeHero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const canHoverRef = useRef(false);

  const [status, setStatus] = useState<ClinicOpenState | null>(null);
  const [isPulsing, setIsPulsing] = useState(false);

  // Multi-plane pointer parallax values (-1..1 normalized across hero viewport)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 95, damping: 24, mass: 0.75 });
  const springY = useSpring(rawY, { stiffness: 95, damping: 24, mass: 0.75 });

  // Scroll-driven vertical separation (works cleanly on both desktop and mobile)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Counter-moving deeper architectural arc & halo
  const haloPointerX = useTransform(springX, (v) => v * -16);
  const haloPointerY = useTransform(springY, (v) => v * -12);
  const haloScrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const haloY = useTransform([haloPointerY, haloScrollY], ([p, s]: number[]) => p + s);

  // Mid-plane doctor portrait (clean 2D parallax + subtle tilt, zero 3D box layer)
  const portraitPointerX = useTransform(springX, (v) => v * 15);
  const portraitPointerY = useTransform(springY, (v) => v * 10);
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const portraitY = useTransform([portraitPointerY, portraitScrollY], ([p, s]: number[]) => p + s);
  const portraitRotate = useTransform(springX, (v) => v * 1.1);

  // Foreground callouts (higher parallax depth factor for crisp 3D separation)
  const badgeTopX = useTransform(springX, (v) => v * 26);
  const badgeTopPointerY = useTransform(springY, (v) => v * 18);
  const badgeTopScrollY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const badgeTopY = useTransform([badgeTopPointerY, badgeTopScrollY], ([p, s]: number[]) => p + s);

  const badgeMidX = useTransform(springX, (v) => v * 30);
  const badgeMidPointerY = useTransform(springY, (v) => v * 20);
  const badgeMidScrollY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const badgeMidY = useTransform([badgeMidPointerY, badgeMidScrollY], ([p, s]: number[]) => p + s);

  // Diagonal architectural wedge slight horizontal breath
  const wedgeX = useTransform(springX, (v) => v * -8);

  useEffect(() => {
    const update = () => setStatus(getClinicOpenState());
    update();
    const timer = window.setInterval(update, 30_000);
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncPointer = () => {
      canHoverRef.current = finePointer.matches && !reduceMotion;
    };
    syncPointer();
    finePointer.addEventListener("change", syncPointer);

    return () => {
      window.clearInterval(timer);
      finePointer.removeEventListener("change", syncPointer);
    };
  }, [reduceMotion]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!canHoverRef.current || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  function handlePortraitEnter() {
    if (reduceMotion) return;
    setIsPulsing(true);
  }

  function scrollToSection(hashHref: string) {
    if (!hashHref.startsWith("#")) return;
    const el = document.querySelector(hashHref);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <div className="hc-page">
      {/* Unified Editorial Sticky Header */}
      <SiteHeader label="Home" theme="light" onHashNavigate={scrollToSection} />

      <section
        ref={heroRef}
        id="concept-top"
        className="hc-hero"
        aria-labelledby="hc-title"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Diagonal architectural stone backdrop split (Depth layer 0) */}
        <motion.div
          className="hc-wedge"
          style={reduceMotion ? undefined : { x: wedgeX }}
          aria-hidden="true"
        >
          <svg
            className="hc-wedge__svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="28"
              y1="0"
              x2="0"
              y2="100"
              className="hc-wedge__line"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.div>

        {/* Main 2-Column Editorial Hero Grid */}
        <div className="hc-grid">
          {/* Left Column: Brand Headline, Copy, CTAs & Verified Clinic Proof */}
          <div className="hc-copy">
            <p className="hc-eyebrow">
              <span className="hc-eyebrow__rule" aria-hidden="true" />
              Old Town · Bhubaneswar
            </p>

            <h1 id="hc-title" className="hc-headline">
              <span className="hc-headline__line">Expertise you desire,</span>
              <span className="hc-headline__line">
                <em>care you deserve.</em>
              </span>
            </h1>

            <p className="hc-lede">
              Dental, skin, hair and PMU care under one calm roof — planned around long-term health,
              minimal-invasion precision, and natural aesthetics.
            </p>

            <div className="hc-actions">
              <a href={CLINIC.bookingHref} className="hc-btn hc-btn--primary">
                <span>Book Appointment</span>
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="hc-btn hc-btn--ghost"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#services");
                }}
              >
                <span>Explore Services</span>
                <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>

            <Link href="/our-clinic#our-clinic-team" className="hc-proof" aria-label="Clinic credentials and hours">
              <div className="hc-proof__avatars" aria-hidden="true">
                <span className="hc-proof__avatar hc-proof__avatar--img">
                  <Image
                    src="/images/doctors/dr-manisha.webp"
                    alt=""
                    width={48}
                    height={48}
                    className="hc-proof__avatar-photo"
                  />
                </span>
                <span className="hc-proof__avatar hc-proof__avatar--mono">SP</span>
                <span className="hc-proof__avatar hc-proof__avatar--mark">
                  <BrandMark className="hc-proof__avatar-logo" />
                </span>
              </div>

              <div className="hc-proof__copy">
                <p className="hc-proof__title">
                  10+ Years Practice · 4 Care Wings
                </p>
                <p className="hc-proof__meta">
                  <span
                    className={`hc-proof__dot ${
                      status?.isOpen ? "is-open" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {status
                      ? `${status.label} · ${status.detail}`
                      : "Lingaraj Temple Rd · Old Town"}
                  </span>
                </p>
              </div>
            </Link>
          </div>

          {/* Right Column: Multi-Plane Parallax Studio Stage */}
          <div className="hc-stage">
            {/* Deep counter-moving architectural arch & orbital ring (Depth -0.45x) */}
            <motion.div
              className="hc-stage__halo"
              style={
                reduceMotion
                  ? undefined
                  : { x: haloPointerX, y: haloY }
              }
              aria-hidden="true"
            >
              <span className="hc-stage__orb" />
              <span className="hc-stage__ring" />
            </motion.div>

            {/* Primary Transparent-Cutout Doctor Portrait (Depth 1.0x + gentle tilt + hover pulse) */}
            <motion.div
              className="hc-portrait-wrap"
              style={
                reduceMotion
                  ? undefined
                  : {
                      x: portraitPointerX,
                      y: portraitY,
                      rotate: portraitRotate,
                    }
              }
              initial={reduceMotion ? false : { y: 18, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              <div
                className={`hc-portrait-pulse${isPulsing && !reduceMotion ? " is-pulsing" : ""}`}
                onMouseEnter={handlePortraitEnter}
                onAnimationEnd={() => setIsPulsing(false)}
              >
                <Image
                  src="/images/doctors/dr-manisha-hero.webp"
                  alt="Dr. Manisha Mohanty — Founder, Dental Surgeon and Aesthetician at Aesthédent Clinic"
                  width={682}
                  height={1024}
                  sizes="(max-width: 699px) 84vw, (max-width: 1199px) 44vw, 490px"
                  quality={88}
                  priority
                  className="hc-portrait"
                />
              </div>
            </motion.div>

            {/* Foreground Glass Card 1 — Upper Right Signature (Depth 1.75x) */}
            <motion.aside
              className="hc-float-card hc-float-card--top"
              style={
                reduceMotion
                  ? undefined
                  : { x: badgeTopX, y: badgeTopY }
              }
              aria-label="Founder credentials"
            >
              <div className="hc-float-card__head">
                <span className="hc-float-card__dot" aria-hidden="true" />
                <span className="hc-float-card__kicker">{CLINIC.name}</span>
              </div>
              <p className="hc-float-card__main">By Dr. Manisha Mohanty</p>
              <p className="hc-float-card__sub">BDS · MPH (Gold Medalist) · ILAMED</p>
            </motion.aside>

            {/* Foreground Glass Card 2 — Lower Left Specialities (Depth 2.0x) */}
            <motion.aside
              className="hc-float-card hc-float-card--mid"
              style={
                reduceMotion
                  ? undefined
                  : { x: badgeMidX, y: badgeMidY }
              }
              aria-label="Clinic specialities"
            >
              <div className="hc-float-card__head">
                <Sparkles size={13} strokeWidth={1.8} className="hc-float-card__ico" aria-hidden="true" />
                <span className="hc-float-card__kicker">One Roof Care</span>
              </div>
              <p className="hc-float-card__main">Dental · Skin · Hair · PMU</p>
              <p className="hc-float-card__sub">Personalised Aesthetic & Restorative Care</p>
            </motion.aside>
          </div>
        </div>

      </section>

      {/* Four Specialties Section (#services anchor) */}
      <section id="services" className="hc-services" aria-labelledby="hc-services-title">
        <div className="hc-services__inner">
          <div className="hc-services__head">
            <div>
              <p className="hc-services__eyebrow">01 — Specialties</p>
              <h2 id="hc-services-title" className="hc-services__title">
                Four disciplines, <em>one calm standard.</em>
              </h2>
            </div>
            <p className="hc-services__note">
              Dental, skin, hair and PMU care under one roof — choose a discipline to explore
              treatments, approach and consultation details.
            </p>
          </div>

          <div className="hc-services__grid">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={SERVICE_ROUTES[service.id]}
                className="hc-service-card"
              >
                <div className="hc-service-card__media">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 699px) 92vw, (max-width: 1099px) 46vw, 23vw"
                    className="hc-service-card__img"
                    style={{ objectPosition: service.image.position }}
                  />
                </div>
                <div className="hc-service-card__body">
                  <span className="hc-service-card__num">{service.number}</span>
                  <h3 className="hc-service-card__name">{service.name}</h3>
                  <p className="hc-service-card__desc">{service.descriptor}</p>
                  <span className="hc-service-card__cta">
                    Explore {service.name}
                    <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
