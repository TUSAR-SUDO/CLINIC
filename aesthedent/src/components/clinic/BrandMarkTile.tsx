"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useNearViewport } from "@/lib/use-near-viewport";

function StaticMarkFallback({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-8">
      <Image
        src="/images/logo/aesthedent-mark.png"
        alt={label}
        width={180}
        height={180}
        sizes="180px"
        className="h-auto w-[58%] object-contain"
      />
    </div>
  );
}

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
  const nearViewport = useNearViewport(hostRef, { rootMargin: "240px 0px" });
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const shouldRenderWebGl = nearViewport && !reduceMotion;

  return (
    <div ref={hostRef} className={className} style={{ position: "relative", overflow: "hidden" }}>
      {shouldRenderWebGl ? (
        <BrandGlassReveal className="h-full w-full" label={label} />
      ) : (
        <StaticMarkFallback label={label} />
      )}
    </div>
  );
}
