"use client";

import dynamic from "next/dynamic";
import NextLink from "next/link";
import { useRef, type CSSProperties } from "react";
import SiteMap from "@/components/site/SiteMap";
import { BrandMark } from "@/components/hero/Logo";
import { CLINIC } from "@/lib/clinic";
import { fraunces } from "@/lib/fonts";
import { useNearViewport } from "@/lib/use-near-viewport";

const DoodleCrewFooter = dynamic(
  () => import("@/components/ui/doodle-crew-footer"),
  { ssr: false, loading: () => <FooterPlaceholder /> },
);

const directionsHref = `https://maps.google.com/?q=${encodeURIComponent(
  `${CLINIC.address.line1}, ${CLINIC.address.line2}, ${CLINIC.address.city} ${CLINIC.address.postalCode}`,
)}`;

const FOOTER_BLURB =
  "A multi-speciality dental, skin, hair and PMU clinic on Lingaraj Temple Road, Old Town, Bhubaneswar — serving Samantarapur and the surrounding areas.";
const FOOTER_TAGLINE = "The expertise you desire, the experience you deserve.";
const FOOTER_COPYRIGHT = "© 2026 Aesthédent · Old Town, Bhubaneswar";

const COLUMNS = [
  {
    title: "Care",
    links: [
      { label: "Dental", href: "/dental" },
      { label: "Skin", href: "/skin" },
      { label: "Hair", href: "/hair" },
      { label: "PMU", href: "/pmu" },
    ],
  },
  {
    title: "Clinic",
    links: [
      { label: "Home", href: "/" },
      { label: "Our clinic", href: "/our-clinic" },
      { label: "Doctors", href: "/our-clinic#our-clinic-team" },
      { label: "Contact", href: "/#clinic-info" },
      { label: "Book a visit", href: CLINIC.bookingHref },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: CLINIC.address.shortLine1, href: directionsHref },
      { label: CLINIC.address.shortLine2, href: directionsHref },
      { label: "Get directions", href: directionsHref },
    ],
  },
  {
    title: "Call",
    links: [
      { label: CLINIC.phone.primaryDisplay, href: CLINIC.phone.primaryHref },
      { label: CLINIC.hours.closedDisplay, href: CLINIC.phone.primaryHref },
    ],
  },
];

const CREW = [
  { kind: "yeti", letter: 0, seat: "front", offset: -0.32, name: "Bruno", says: "Here for the smiles." },
  { kind: "bird", letter: 1, seat: "top", offset: 0.02, name: "Pip", says: "Just checking in." },
  {
    kind: "mushroom",
    letter: 2,
    seat: "front",
    offset: 0.12,
    scale: 0.95,
    name: "Morel",
    says: "A little care goes a long way.",
  },
  { kind: "kid", letter: 4, seat: "top", offset: -0.05, name: "Juno", says: "Best seat in the clinic." },
  { kind: "ghost", letter: 6, seat: "behind", offset: 0, name: "Boo", says: "No scary appointments here." },
  { kind: "cat", letter: 7, seat: "front", offset: 0.42, flip: true, name: "Patch", says: "Take it slow." },
] as const;

function FooterPlaceholder() {
  return (
    <footer
      className="site-footer dcf-placeholder"
      style={
        {
          "--dcf-serif": fraunces.style.fontFamily,
        } as CSSProperties
      }
      aria-label="Site footer"
    >
      <div className="dcf-placeholder__top">
        <div className="dcf-placeholder__brand">
          <span className="dcf-placeholder__logo" aria-hidden="true">
            <BrandMark className="dcf-placeholder__mark" />
          </span>
          <span className="dcf-placeholder__brandname">{CLINIC.name}</span>
        </div>
        <p className="dcf-placeholder__blurb">{FOOTER_BLURB}</p>
        <nav className="dcf-placeholder__cols" aria-label="Footer links">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="dcf-placeholder__coltitle">{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.label}`}>
                    {link.href.startsWith("/") ? (
                      <NextLink className="dcf-placeholder__link" href={link.href}>
                        {link.label}
                      </NextLink>
                    ) : (
                      <a
                        className="dcf-placeholder__link"
                        href={link.href}
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="dcf-placeholder__spacer" aria-hidden="true" />

      <div className="dcf-placeholder__cta">
        <p className="dcf-placeholder__tagline">{FOOTER_TAGLINE}</p>
        <div className="dcf-placeholder__actions">
          <a className="dcf-placeholder__btn is-solid" href={CLINIC.bookingHref}>
            Book a visit
          </a>
          <a className="dcf-placeholder__btn is-outline" href={CLINIC.phone.primaryHref}>
            Call the clinic
          </a>
        </div>
      </div>

      <div className="dcf-placeholder__bar">
        <span>{FOOTER_COPYRIGHT}</span>
      </div>
    </footer>
  );
}

export default function SiteFooter() {
  const footerSlotRef = useRef<HTMLDivElement>(null);
  const shouldLoadFooter = useNearViewport(footerSlotRef, { rootMargin: "700px 0px" });

  return (
    <div className="site-footer-region">
      <SiteMap />
      <div className="site-footer-slot" ref={footerSlotRef}>
        {shouldLoadFooter ? (
          <DoodleCrewFooter
            className="site-footer"
            wordmark="AESTHÉDENT"
            brand="Aesthédent"
            blurb={FOOTER_BLURB}
            tagline={FOOTER_TAGLINE}
            columns={COLUMNS}
            actions={[
              { label: "Book a visit", href: CLINIC.bookingHref, icon: "sparkle", variant: "solid" },
              { label: "Call the clinic", href: CLINIC.phone.primaryHref, icon: "heart", variant: "outline" },
            ]}
            crew={[...CREW]}
            doodles={["sparkle", "heart", "star", "spiral", "plane", "bolt"]}
            doodleCount={10}
            copyright={FOOTER_COPYRIGHT}
            legal={[]}
            socials={[]}
            palette={{ background: "#2a0e1e", ink: "#f3eee8", accent: "#d9a79e" }}
            fontFamily={fraunces.style.fontFamily}
            serifFamily={fraunces.style.fontFamily}
            tracking={-0.03}
            height="720px"
          />
        ) : (
          <FooterPlaceholder />
        )}
      </div>
    </div>
  );
}
