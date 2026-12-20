"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import { CLINIC, getClinicOpenState, type ClinicOpenState } from "@/lib/clinic";
import { SERVICES, type ServiceId } from "@/lib/services";

const SERVICE_ROUTES: Record<ServiceId, string> = {
  dental: "/dental",
  skin: "/skin",
  hair: "/hair",
  pmu: "/pmu",
};

export default function ConceptHomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const canHoverRef = useRef(false);
  const rafRef = useRef(0);

  const [reduceMotion, setReduceMotion] = useState(false);
  const [status, setStatus] = useState<ClinicOpenState | null>(null);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const update = () => setStatus(getClinicOpenState());
    update();
    const timer = window.setInterval(update, 30_000);

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncPointer = () => {
      setReduceMotion(rm.matches);
      canHoverRef.current = finePointer.matches && !rm.matches;
    };
    syncPointer();
    rm.addEventListener("change", syncPointer);
    finePointer.addEventListener("change", syncPointer);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.clearInterval(timer);
      rm.removeEventListener("change", syncPointer);
      finePointer.removeEventListener("change", syncPointer);
    };
  }, []);

  function applyParallax(nx: number, ny: number) {
    if (!portraitWrapRef.current) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = portraitWrapRef.current;
      if (!el) return;
      el.style.setProperty("--hero-px", `${(nx * 12).toFixed(2)}px`);
      el.style.setProperty("--hero-py", `${(ny * 7).toFixed(2)}px`);
      el.style.setProperty("--hero-rot", `${(nx * 0.8).toFixed(2)}deg`);
    });
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!canHoverRef.current || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    applyParallax(nx, ny);
  }

  function handlePointerLeave() {
    applyParallax(0, 0);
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
        <div className="hc-arch">
          {/* Left 60%: Editorial Statement + Interactive 4-Discipline Index */}
          <div className="hc-arch__left">
            <div className="hc-arch__intro">
              <div className="hc-arch__meta">
                <span>Old Town · Bhubaneswar</span>
                <span className="hc-arch__status">
                  <span
                    className={`hc-proof__dot ${status?.isOpen ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                  <span>
                    {status ? `${status.label} · ${status.detail}` : "Giani Zail Singh Rd"}
                  </span>
                </span>
              </div>

              <h1 id="hc-title" className="hc-headline">
                <span className="hc-headline__line">Expertise you desire,</span>
                <span className="hc-headline__line">
                  <em>care you deserve.</em>
                </span>
              </h1>

              <p className="hc-lede">
                Dental, skin, hair and PMU care under one calm roof — planned around long-term
                health, minimal-invasion precision, and natural aesthetics.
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
            </div>

            <nav className="hc-index" aria-label="Four clinical disciplines">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={SERVICE_ROUTES[service.id]}
                  className="hc-index__row"
                >
                  <span className="hc-index__num">{service.number}</span>
                  <span className="hc-index__label">
                    <strong>{service.name}</strong>
                    <span className="hc-index__sub">{service.descriptor}</span>
                  </span>
                  <ArrowRight size={15} strokeWidth={1.7} className="hc-index__arrow" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Right 40%: Clean Architectural Portrait Frame */}
          <div className="hc-arch__right">
            <div className="hc-arch__frame-meta" aria-hidden="true">
              <span>Founder · 10+ Yrs</span>
              <span>Est. 2025</span>
            </div>

            <div className="hc-arch__stage">
              <div className="hc-arch__datum-v" aria-hidden="true" />
              <div className="hc-arch__datum-h" aria-hidden="true" />
              <div className="hc-arch__niche" aria-hidden="true" />

              <div ref={portraitWrapRef} className="hc-portrait-wrap">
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
                    sizes="(max-width: 699px) 78vw, (max-width: 1199px) 38vw, 360px"
                    quality={88}
                    priority
                    fetchPriority="high"
                    className="hc-portrait"
                  />
                </div>
              </div>
            </div>

            <div className="hc-arch__caption">
              <div>
                <p className="hc-arch__doc">Dr. Manisha Mohanty</p>
                <p className="hc-arch__creds">Founder · BDS, MPH (Gold Medalist), ILAMED</p>
              </div>
              <Link href="/doctors" className="hc-arch__more">
                <span>Our Doctors</span>
                <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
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
                    sizes="(max-width: 699px) 88vw, (max-width: 1099px) 44vw, 22vw"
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
