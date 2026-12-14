"use client";

import NextLink from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/hero/Logo";
import { CLINIC } from "@/lib/clinic";
import { scrollToTop } from "@/lib/smooth-scroll";

const DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${CLINIC.address.line1}, ${CLINIC.address.line2}, ${CLINIC.address.city} ${CLINIC.address.postalCode}`,
)}`;

const CARE_LINKS = [
  { label: "Dental care", href: "/dental" },
  { label: "Skin clinic", href: "/skin" },
  { label: "Hair & scalp", href: "/hair" },
  { label: "Permanent makeup (PMU)", href: "/pmu" },
] as const;

const CLINIC_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our clinic & doctors", href: "/our-clinic" },
  { label: "Dr. Manisha Mohanty", href: "/our-clinic#our-clinic-team" },
  { label: "Book a visit", href: CLINIC.bookingHref },
] as const;

export default function ClinicSimpleFooter() {
  return (
    <footer className="hc-footer" aria-label="Clinic footer">
      <div className="hc-footer__inner">
        <div className="hc-footer__top">
          <div className="hc-footer__brand">
            <NextLink href="/" className="hc-footer__logo-link">
              <span className="hc-footer__logo-badge" aria-hidden="true">
                <BrandMark className="hc-footer__mark" />
              </span>
              <span>
                <span className="hc-footer__name">{CLINIC.name}</span>
                <span className="hc-footer__tag">Dental · Skin · Hair · PMU</span>
              </span>
            </NextLink>
            <p className="hc-footer__blurb">
              A multi-speciality dental, skin, hair and PMU clinic on Lingaraj Temple Road, Old Town,
              Bhubaneswar — serving Samantarapur and surrounding areas.
            </p>
          </div>

          <nav className="hc-footer__nav" aria-label="Footer navigation">
            <div>
              <h3 className="hc-footer__heading">Specialties</h3>
              <ul className="hc-footer__list">
                {CARE_LINKS.map((item) => (
                  <li key={item.href}>
                    <NextLink href={item.href} className="hc-footer__link">
                      {item.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="hc-footer__heading">Clinic</h3>
              <ul className="hc-footer__list">
                {CLINIC_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <NextLink href={item.href} className="hc-footer__link">
                        {item.label}
                      </NextLink>
                    ) : (
                      <a href={item.href} className="hc-footer__link">
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="hc-footer__heading">Visit & Hours</h3>
              <div className="hc-footer__info">
                <p className="hc-footer__info-line">
                  <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    {CLINIC.address.shortLine1}, {CLINIC.address.shortLine2} · {CLINIC.address.postalCode}
                  </span>
                </p>
                <p className="hc-footer__hours">
                  Mon–Sun: {CLINIC.hours.morning.label} &amp; {CLINIC.hours.evening.label}
                  <br />
                  {CLINIC.hours.closedDisplay}
                </p>
                <a
                  href={DIRECTIONS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hc-footer__directions"
                >
                  Open in Google Maps
                  <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="hc-footer__heading">Appointments</h3>
              <div className="hc-footer__cta-col">
                <a href={CLINIC.phone.primaryHref} className="hc-footer__phone">
                  <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{CLINIC.phone.primaryDisplay}</span>
                </a>
                <a href={CLINIC.bookingHref} className="hc-footer__book">
                  Book Appointment
                </a>
              </div>
            </div>
          </nav>
        </div>

        <div className="hc-footer__bottom">
          <p className="hc-footer__copy">
            © 2026 {CLINIC.name} · Old Town, Bhubaneswar
          </p>
          <button
            type="button"
            className="hc-footer__top-btn"
            onClick={() => scrollToTop(false)}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
