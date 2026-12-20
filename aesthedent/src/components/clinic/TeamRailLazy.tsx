"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useNearViewport } from "@/lib/use-near-viewport";
import type { TeamLanyardRailProps } from "@/components/ui/team-lanyard-rail";

const TeamLanyardRail = dynamic(
  () => import("@/components/ui/team-lanyard-rail"),
  {
    ssr: false,
    loading: () => <div className="our-clinic__rail-placeholder" aria-hidden="true" />,
  },
);

export default function TeamRailLazy(props: TeamLanyardRailProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const shouldLoad = useNearViewport(slotRef, { rootMargin: "200px 0px" });

  return (
    <div className="our-clinic__rail-slot" ref={slotRef}>
      {shouldLoad ? (
        <TeamLanyardRail {...props} />
      ) : (
        <div className="our-clinic__rail-placeholder" aria-hidden="true" />
      )}
    </div>
  );
}
