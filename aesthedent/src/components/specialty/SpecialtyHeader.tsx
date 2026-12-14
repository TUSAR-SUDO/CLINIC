"use client";

import SiteHeader from "@/components/site/SiteHeader";

export type HeaderTheme = "light" | "dark";

interface SpecialtyHeaderProps {
  /** Page name, used by the mobile menu for `aria-current`. */
  label: string;
  /** Kept for caller compatibility; active item is derived from the route. */
  activeIndex?: number;
  theme?: HeaderTheme;
}

/**
 * Shared site header rendered across dental, skin, hair, PMU and our-clinic pages.
 */
export default function SpecialtyHeader({
  label,
  theme = "light",
}: SpecialtyHeaderProps) {
  return <SiteHeader label={label} theme={theme} showProgress />;
}
