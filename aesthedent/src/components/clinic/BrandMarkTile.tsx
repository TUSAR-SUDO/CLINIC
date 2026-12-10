"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const BrandGlassReveal = dynamic(
  () => import("@/components/ui/glass-icon-reveal").then((m) => m.BrandGlassReveal),
  { ssr: false },
);

export default function BrandMarkTile({
  className,
  label,
}: {
  className?: string;
  label: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={hostRef} className={className} style={{ position: "relative", overflow: "hidden" }}>
      {shouldLoad && (
        <BrandGlassReveal
          className="h-full w-full"
          label={label}
        />
      )}
    </div>
  );
}
