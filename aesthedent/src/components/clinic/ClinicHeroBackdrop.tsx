"use client";

import Image from "next/image";
import * as React from "react";

/**
 * Photographic backdrop for the /our-clinic hero.
 *
 * The photograph is a texture, not a claim about the premises: a warm plaster
 * wall with leaf shadows. Two decorative layers sit over it — a cream veil that
 * keeps the headline readable, and a slow drifting light — and the whole stack
 * shifts a few pixels against the pointer so the hero feels alive without
 * needing WebGL or a video.
 *
 * Pointer tracking writes CSS variables on the wrapper instead of React state,
 * so moving the mouse never re-renders the page. Under reduced motion the
 * effect is skipped and the layers stay still.
 */
export default function ClinicHeroBackdrop() {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        node.style.setProperty("--hero-x", x.toFixed(3));
        node.style.setProperty("--hero-y", y.toFixed(3));
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="our-clinic__hero-bg" ref={ref} aria-hidden="true">
      <Image
        src="/images/hero/our-clinic-bg.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="our-clinic__hero-photo"
      />
      <span className="our-clinic__hero-glow" />
      <span className="our-clinic__hero-veil" />
    </div>
  );
}
