"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useNearViewport } from "@/lib/use-near-viewport";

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
  const shouldLoad = useNearViewport(hostRef, { rootMargin: "320px 0px" });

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
