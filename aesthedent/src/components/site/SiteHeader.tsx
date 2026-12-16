"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Menu, Phone } from "lucide-react";
import { BrandMark } from "@/components/hero/Logo";
import SiteMenu from "@/components/site/SiteMenu";
import { CLINIC } from "@/lib/clinic";
import { trackCallClick } from "@/lib/analytics";

export interface SiteHeaderProps {
  /** Active page label for mobile drawer `aria-current`. */
  label?: string;
  /** Light surface (default) or dark hero surface (e.g. /hair). */
  theme?: "light" | "dark";
  /** Show top reading progress hairline on interior specialty/clinic pages. */
  showProgress?: boolean;
  /** Optional smooth scroll handler when navigating on `/`. */
  onHashNavigate?: (hashHref: string) => void;
}

const HEADER_LINKS = [
  { label: "Home", href: "/", hash: "#concept-top" },
  { label: "Services", href: "/#services", hash: "#services" },
  { label: "Our clinic", href: "/our-clinic", hash: null },
  { label: "Doctors", href: "/doctors", hash: null },
  { label: "Contact", href: "/contact", hash: null },
] as const;

const SPECIALTY_PATHS = new Set(["/dental", "/skin", "/hair", "/pmu"]);

export default function SiteHeader({
  label,
  theme = "light",
  showProgress = false,
  onHashNavigate,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const media = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", handleChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      media.removeEventListener("change", handleChange);
    };
  }, []);

  const isOnHome = pathname === "/";

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string | null) => {
    if (!isOnHome || !hash) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    if (onHashNavigate) {
      onHashNavigate(hash);
    } else {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <header
      className="hc-header"
      data-theme={theme}
      data-scrolled={scrolled ? "true" : "false"}
      data-interior={showProgress ? "true" : "false"}
    >
      <div className="hc-header__inner">
        <Link href="/" className="hc-brand" aria-label={`${CLINIC.name} — home`}>
          <BrandMark className="hc-brand__mark" />
          <span className="hc-brand__text">
            <span className="hc-brand__name">{CLINIC.name}</span>
            <span className="hc-brand__tag">DENTAL · SKIN · HAIR · PMU</span>
          </span>
        </Link>

        <nav className="hc-nav" aria-label="Primary navigation">
          {HEADER_LINKS.map((item) => {
            const isActive =
              (item.label === "Home" && isOnHome) ||
              (item.label === "Services" && SPECIALTY_PATHS.has(pathname)) ||
              (item.label === "Our clinic" && pathname === "/our-clinic") ||
              (item.label === "Doctors" && pathname === "/doctors") ||
              (item.label === "Contact" && pathname === "/contact");

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`hc-nav__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleLinkClick(e, item.hash)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hc-header__right">
          <a
            href={CLINIC.phone.primaryHref}
            className="hc-header__call"
            onClick={() => trackCallClick("header")}
          >
            <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>{CLINIC.phone.primaryDisplay}</span>
          </a>

          <button
            type="button"
            className="hc-header__menu"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={19} strokeWidth={1.65} aria-hidden="true" />
          </button>
        </div>
      </div>

      {showProgress && !reduceMotion && (
        <motion.span
          className="spec-header__progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      )}

      <SiteMenu open={menuOpen} onClose={closeMenu} items={CLINIC.nav} activeLabel={label} />
    </header>
  );
}
