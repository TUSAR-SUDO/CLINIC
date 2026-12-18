"use client";

import * as React from "react";

interface SiteLoaderContextType {
  isRevealed: boolean;
  isLoaded: boolean;
  skipIntro: () => void;
}

const DEFAULT_VALUE: SiteLoaderContextType = {
  isRevealed: true,
  isLoaded: true,
  skipIntro: () => {},
};

const SiteLoaderContext = React.createContext<SiteLoaderContextType>(DEFAULT_VALUE);

export const useSiteLoader = () => React.useContext(SiteLoaderContext);

/**
 * Option A (Instant Hero Load): renders page content immediately with zero
 * blocking curtain or initial WebGL load so first paint and mobile speed
 * stay instantaneous on every connection.
 */
export function SiteLoaderProvider({ children }: { children: React.ReactNode }) {
  return (
    <SiteLoaderContext.Provider value={DEFAULT_VALUE}>
      <div className="site-content-root">{children}</div>
    </SiteLoaderContext.Provider>
  );
}

export default SiteLoaderProvider;
