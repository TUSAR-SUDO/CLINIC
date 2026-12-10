"use client";

import { useEffect, useState, type RefObject } from "react";

interface UseNearViewportOptions {
  /** Margin around the viewport to begin preloading before the element becomes visible. */
  rootMargin?: string;
  /** Keep mounted once triggered (default true). */
  once?: boolean;
  /** Skip observing when false (e.g. feature disabled on this device). */
  enabled?: boolean;
}

/**
 * Observes a host element and reports when it enters (or nears) the viewport.
 */
export function useNearViewport<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = "350px 0px", once = true, enabled = true }: UseNearViewportOptions = {},
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((entry) => entry.isIntersecting);
        if (hit) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin, once, enabled]);

  return enabled ? inView : false;
}
