"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSiteLoader } from "@/components/ui/site-loader";
import "@/styles/clinic-spotlight.css";

const EASE = [0.16, 1, 0.3, 1] as const;
const CYCLE_MS = 5600;

interface HighlightSlide {
  id: string;
  tab: string;
  eyebrow: string;
  headline: string;
  detail: string;
  image: string;
  imageAlt: string;
  imagePos: string;
  badge: string;
}

const HIGHLIGHTS: readonly HighlightSlide[] = [
  {
    id: "experience",
    tab: "The Clinic",
    eyebrow: "The Aesthédent Experience",
    headline: "Expertise you desire, care you deserve.",
    detail: "18 dental specialisations alongside curated skin, hair & PMU in calm.",
    image: "/images/hero/our-clinic-bg.webp",
    imageAlt: "Sunlit plaster walls inside Aesthédent Clinic",
    imagePos: "center center",
    badge: "Old Town",
  },
  {
    id: "philosophy",
    tab: "Philosophy",
    eyebrow: "Minimal-Invasion Care",
    headline: "Thoughtful care, lasting harmony.",
    detail: "Futuristic therapeutic precision designed around unhurried one-to-one comfort.",
    image: "/images/dental/visit-detail.webp",
    imageAlt: "Natural, healthy aesthetic smile care at Aesthédent",
    imagePos: "center center",
    badge: "4 Care Wings",
  },
  {
    id: "leadership",
    tab: "Leadership",
    eyebrow: "Founder & Clinical Practice · 10+ Yrs",
    headline: "Dentistry & aesthetics in calm unison.",
    detail: "Dr. Manisha Mohanty (BDS, MPH Gold Medalist, ILAMED Germany) & Dr. Shaswatee Panda.",
    image: "/images/doctors/dr-manisha.webp",
    imageAlt: "Dr. Manisha Mohanty, founder of Aesthédent Clinic",
    imagePos: "50% 16%",
    badge: "ILAMED",
  },
] as const;

const SPECIALTIES = [
  { id: "dental", label: "Dental", href: "/dental" },
  { id: "skin", label: "Skin", href: "/skin" },
  { id: "hair", label: "Hair", href: "/hair" },
  { id: "pmu", label: "PMU", href: "/pmu" },
] as const;

function SpecialtyGlyph({ id }: { id: (typeof SPECIALTIES)[number]["id"] }) {
  switch (id) {
    case "dental":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.8 6.8c0-2.1 1.6-3.5 3.4-3.5 1 0 1.4.45 1.8.45s.8-.45 1.8-.45c1.8 0 3.4 1.4 3.4 3.5 0 2.75-1.15 5.15-1.65 8.15-.3 1.75-1.02 2.85-1.85 2.85-.88 0-1.12-2.05-1.7-2.05s-.82 2.05-1.7 2.05c-.83 0-1.55-1.1-1.85-2.85-.5-3-1.65-5.4-1.65-8.15Z" />
          <path d="M9.6 7.4c.55.4 1.45.55 2.4.55" opacity="0.55" />
        </svg>
      );
    case "skin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.2c.65 4.45 3.35 7.15 7.8 7.8-4.45.65-7.15 3.35-7.8 7.8-.65-4.45-3.35-7.15-7.8-7.8 4.45-.65 7.15-3.35 7.8-7.8Z" />
          <path d="M18.2 4.2v2.4M17 5.4h2.4" strokeWidth="1.35" />
        </svg>
      );
    case "hair":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4.2c-.8 3.2-3.4 6.2-3.4 9.5a3.4 3.4 0 0 0 6.8 0c0-3.3-2.6-6.3-3.4-9.5Z" />
          <path d="M12 10.2v7M12 14.5c1.1-.6 1.7-1.5 1.8-2.5" opacity="0.6" />
          <path d="M6.2 19.4c3.6-1.1 8-1.1 11.6 0" opacity="0.5" />
        </svg>
      );
    case "pmu":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.2 10.4c2.8-2.5 6.4-3.6 10.6-3.1 2 .25 3.8.95 5 1.9" />
          <path d="M5.4 14.2c2 1.85 4.3 2.75 6.8 2.75 2.55 0 4.85-.9 6.7-2.65" />
          <path d="M8.8 16.7l-.7 1.75M12.2 17.05V19M15.6 16.65l.75 1.7" opacity="0.65" />
        </svg>
      );
  }
}

export default function ClinicSpotlight() {
  const reduceMotion = useReducedMotion();
  const { isRevealed } = useSiteLoader();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isRevealed || paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HIGHLIGHTS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isRevealed, paused, reduceMotion]);

  const item = HIGHLIGHTS[active];

  const handleScrollToCare = () => {
    const nextSection = document.querySelector(".fr-section");
    if (!nextSection) return;
    nextSection.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <motion.aside
        className="clinic-spotlight"
        aria-label="Clinic highlights and specialities"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.65, delay: 0.42, ease: EASE }
        }
      >
        {/* Pearlescent rose-berry silk wave + sculptural botanical blossom arc */}
        <svg
          className="clinic-spotlight__silk"
          viewBox="0 0 920 156"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="cs-ribbon-main" x1="0" y1="0.88" x2="1" y2="0.12">
              <stop offset="0%" stopColor="#d9a79e" stopOpacity="0" />
              <stop offset="32%" stopColor="#cf8eb4" stopOpacity="0.12" />
              <stop offset="72%" stopColor="#6b2237" stopOpacity="0.19" />
              <stop offset="100%" stopColor="#3a1530" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="cs-ribbon-soft" x1="0.15" y1="1" x2="0.95" y2="0.25">
              <stop offset="0%" stopColor="#d9a79e" stopOpacity="0.06" />
              <stop offset="58%" stopColor="#b86b99" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="cs-bloom-tr" cx="0.9" cy="0.2" r="0.38">
              <stop offset="0%" stopColor="#ecc2dc" stopOpacity="0.58" />
              <stop offset="52%" stopColor="#c979aa" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#c979aa" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cs-petal" cx="0.5" cy="0.65" r="0.65">
              <stop offset="0%" stopColor="#9c4267" stopOpacity="0.24" />
              <stop offset="70%" stopColor="#d9a79e" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
            </radialGradient>
          </defs>
          <rect width="920" height="156" fill="url(#cs-bloom-tr)" />
          <path
            d="M-10 132 C175 154 375 140 535 106 C670 78 785 96 930 66 L930 164 L-10 164 Z"
            fill="url(#cs-ribbon-main)"
          />
          <path
            d="M120 156 C310 120 490 136 695 104 C795 88 865 98 930 82 L930 164 L120 164 Z"
            fill="url(#cs-ribbon-soft)"
          />
          <path
            d="M-10 132 C175 154 375 140 535 106 C670 78 785 96 930 66"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.78"
            strokeWidth="1.25"
          />
          {/* Subtle vector magnolia petals nested cleanly at bottom-right edge */}
          <g transform="translate(866 112)" opacity="0.62">
            <path d="M0 0C-12-26-4-48 8-54C20-44 18-18 0 0Z" fill="url(#cs-petal)" />
            <path d="M0 0C16-24 40-30 50-18C44-4 20 8 0 0Z" fill="url(#cs-petal)" />
            <path d="M0 0C-28-14-46 0-48 14C-34 22-12 14 0 0Z" fill="url(#cs-petal)" />
            <path d="M0 0C-18 18-24 38-12 46C2 42 10 20 0 0Z" fill="url(#cs-petal)" />
          </g>
        </svg>

        <div className="clinic-spotlight__body">
          {/* Left Bay: bounded visual frame (intrinsic dimensions prevent Image fill expansion) */}
          <div className="clinic-spotlight__aperture">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={item.id}
                className="clinic-spotlight__aperture-media"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.28, ease: EASE }
                }
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={120}
                  height={120}
                  sizes="130px"
                  quality={86}
                  loading="eager"
                  className="clinic-spotlight__aperture-img"
                  style={{ objectPosition: item.imagePos }}
                />
                <span className="clinic-spotlight__aperture-scrim" aria-hidden="true" />
                <span className="clinic-spotlight__aperture-tag">{item.badge}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Bay: Expressive editorial story + tab switcher */}
          <div className="clinic-spotlight__center">
            <div className="clinic-spotlight__stage" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={item.id}
                  className="clinic-spotlight__slide"
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={
                    reduceMotion ? { duration: 0 } : { duration: 0.24, ease: EASE }
                  }
                >
                  <div className="clinic-spotlight__eyebrow-row">
                    <span className="clinic-spotlight__pulse-dot" aria-hidden="true" />
                    <p className="clinic-spotlight__eyebrow">{item.eyebrow}</p>
                    <span className="clinic-spotlight__progress-track" aria-hidden="true">
                      <span
                        key={`${item.id}-${paused ? "p" : "r"}`}
                        className={`clinic-spotlight__progress-fill${paused || reduceMotion ? " is-paused" : ""}`}
                      />
                    </span>
                  </div>
                  <p className="clinic-spotlight__headline">{item.headline}</p>
                  <p className="clinic-spotlight__detail">{item.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="clinic-spotlight__tabs" role="tablist" aria-label="Clinic highlights">
              {HIGHLIGHTS.map((entry, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`clinic-spotlight__tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActive(idx)}
                  >
                    <span className="clinic-spotlight__tab-text">{entry.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <span className="clinic-spotlight__divider" aria-hidden="true" />

          {/* Right Bay: 4 pearlescent glass medallions + Explore clinic CTA */}
          <div className="clinic-spotlight__right">
            <nav className="clinic-spotlight__orbs" aria-label="Speciality wings">
              {SPECIALTIES.map((spec) => (
                <Link
                  key={spec.id}
                  href={spec.href}
                  className="clinic-spotlight__orb"
                  aria-label={`Explore ${spec.label} care`}
                >
                  <span className="clinic-spotlight__orb-ico">
                    <SpecialtyGlyph id={spec.id} />
                  </span>
                  <span className="clinic-spotlight__orb-label">{spec.label}</span>
                </Link>
              ))}
            </nav>

            <div className="clinic-spotlight__right-foot">
              <span className="clinic-spotlight__hours-note">Thu closed · 9:30 AM – 8:30 PM</span>
              <Link
                href="/our-clinic"
                className="clinic-spotlight__link"
                aria-label="Explore our clinic and doctors"
              >
                <span>Our clinic</span>
                <span className="clinic-spotlight__link-ico" aria-hidden="true">
                  <ArrowUpRight size={13} strokeWidth={2.1} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Companion center-bottom pill nestled strictly between DoctorsCard & InfoPill (>= 1280px) */}
      <motion.div
        className="clinic-footer-pill-wrap"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.65, delay: 0.48, ease: EASE }
        }
      >
        <div
          className="clinic-footer-pill"
          aria-label="Clinic overview and scroll navigation"
        >
          <div className="clinic-footer-pill__mark" aria-hidden="true">
            <Image
              src="/images/logo/aesthedent-mark.png"
              alt=""
              width={24}
              height={24}
              sizes="24px"
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className="clinic-footer-pill__copy">
            <p className="clinic-footer-pill__kicker">Dental · Skin · Hair · PMU</p>
            <p className="clinic-footer-pill__title">
              One face, four disciplines.
            </p>
          </div>

          <button
            type="button"
            className="clinic-footer-pill__scroll"
            onClick={handleScrollToCare}
            aria-label="Scroll down to view treatments and anatomy"
          >
            <span className="clinic-footer-pill__scroll-text">Explore care</span>
            <span className="clinic-footer-pill__scroll-ico" aria-hidden="true">
              <ArrowDown size={14} strokeWidth={2} />
            </span>
          </button>
        </div>
      </motion.div>
    </>
  );
}
