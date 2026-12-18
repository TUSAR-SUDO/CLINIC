/**
 * Lightweight native scroll helpers respecting `prefers-reduced-motion`.
 * Avoids background requestAnimationFrame loops while keeping identical UX.
 */
const HEADER_OFFSET = 76;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
  );
  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function scrollToTop(immediate = false) {
  if (typeof window === "undefined") return;
  window.scrollTo({
    top: 0,
    behavior: immediate || prefersReducedMotion() ? "auto" : "smooth",
  });
}
