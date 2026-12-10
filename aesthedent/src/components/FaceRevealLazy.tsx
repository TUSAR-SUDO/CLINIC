"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNearViewport } from "@/lib/use-near-viewport";

function FaceRevealPlaceholder() {
  return (
    <div className="fr fr--placeholder" aria-hidden="true">
      <div className="fr__frame">
        <div className="fr__window fr__window--placeholder" />
      </div>
      <div className="fr-tour fr-tour--placeholder" />
    </div>
  );
}

const FaceReveal = dynamic(() => import("./FaceReveal"), {
  ssr: false,
  loading: () => <FaceRevealPlaceholder />,
});

export default function FaceRevealLazy() {
  const slotRef = useRef<HTMLDivElement>(null);
  const shouldLoad = useNearViewport(slotRef, { rootMargin: "100px 0px" });

  return (
    <div className="fr-lazy-slot" ref={slotRef}>
      {shouldLoad ? <FaceReveal /> : <FaceRevealPlaceholder />}
    </div>
  );
}
