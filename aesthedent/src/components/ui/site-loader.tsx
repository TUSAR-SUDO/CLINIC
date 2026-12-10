"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { CLINIC } from "@/lib/clinic";
import { cn } from "@/lib/utils";

const BrandGlassReveal = dynamic(
  () =>
    import("@/components/ui/glass-icon-reveal")
      .then((m) => m.BrandGlassReveal)
      .catch(() => () => null),
  { ssr: false },
);

interface SiteLoaderContextType {
  isRevealed: boolean;
  isLoaded: boolean;
  skipIntro: () => void;
}

const SiteLoaderContext = React.createContext<SiteLoaderContextType>({
  isRevealed: false,
  isLoaded: false,
  skipIntro: () => {},
});

export const useSiteLoader = () => React.useContext(SiteLoaderContext);

const INTRO_KEY = "aesthedent:intro-seen";
/** Intro animation ~2.0s + 0.45s fade-out keeps total duration <= 2.5s */
const INTRO_FALLBACK_MS = 2050;
const INTRO_FADE_MS = 480;

let bootSeenIntro: boolean | null = null;

const readIntro = () => {
  if (typeof window === "undefined") return false;
  if (bootSeenIntro === null) {
    try {
      bootSeenIntro = window.sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      bootSeenIntro = false;
    }
  }
  return bootSeenIntro;
};

const readIntroOnServer = () => false;
const readHydrated = () => true;
const readReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const subscribeIntro = () => () => {};

const rememberIntro = () => {
  try {
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the intro simply plays again.
  }
};

export interface SiteLoaderProviderProps {
  children: React.ReactNode;
}

export function SiteLoaderProvider({ children }: SiteLoaderProviderProps) {
  const pathname = usePathname();
  const isOurClinic = pathname === "/our-clinic";

  const seenIntro = React.useSyncExternalStore(
    subscribeIntro,
    readIntro,
    readIntroOnServer,
  );
  const hydrated = React.useSyncExternalStore(
    subscribeIntro,
    readHydrated,
    readIntroOnServer,
  );
  const reduceMotion = React.useSyncExternalStore(
    subscribeIntro,
    readReducedMotion,
    readIntroOnServer,
  );
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Repeat visits and /our-clinic reveal immediately and skip intro WebGL chunk loading.
  const revealed = isRevealed || seenIntro || isOurClinic || reduceMotion;
  const loaded = isLoaded || seenIntro || isOurClinic || reduceMotion;
  const shouldLoadCanvas = hydrated && !seenIntro && !isOurClinic && !reduceMotion;

  const hasTriggeredRef = React.useRef(false);

  const handleReveal = React.useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    rememberIntro();
    setIsRevealed(true);

    window.setTimeout(() => {
      setIsLoaded(true);
      document.documentElement.dataset.intro = "seen";
    }, INTRO_FADE_MS);
  }, []);

  const handleSkip = React.useCallback(() => {
    handleReveal();
  }, [handleReveal]);

  React.useEffect(() => {
    (window as Window & { __adIntroBooted?: boolean }).__adIntroBooted = true;
    if (seenIntro || isOurClinic) return;

    if (reduceMotion) {
      rememberIntro();
      return;
    }

    // Safety cap: total intro reveal <= ~2.5s even on slower devices
    const fallbackTimer = window.setTimeout(() => {
      handleReveal();
    }, INTRO_FALLBACK_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter" || e.key === "ArrowDown" || e.key === "PageDown") {
        handleReveal();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 6) handleReveal();
    };

    let touchStartY: number | null = null;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? null;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY === null) return;
      const dy = Math.abs((e.touches[0]?.clientY ?? touchStartY) - touchStartY);
      if (dy > 12) handleReveal();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [handleReveal, seenIntro, isOurClinic, reduceMotion]);

  React.useEffect(() => {
    if (revealed) {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
  }, [revealed]);

  const value = React.useMemo(
    () => ({
      isRevealed: revealed,
      isLoaded: loaded,
      skipIntro: handleSkip,
    }),
    [revealed, loaded, handleSkip],
  );

  return (
    <SiteLoaderContext.Provider value={value}>
      {/* Hero renders directly underneath the translucent loader curtain cleanly */}
      <div className="site-content-root">{children}</div>

      {!loaded && (
        <aside
          className={cn("site-loader", revealed && "site-loader--revealing")}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Aesthédent"
          onClick={handleSkip}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            className="site-loader__skip"
            aria-label="Skip intro animation"
          >
            <span>Skip</span>
            <kbd aria-hidden="true">Esc</kbd>
          </button>

          <div className="site-loader__inner">
            <div className="site-loader__stage" onClick={(e) => e.stopPropagation()}>
              {shouldLoadCanvas && (
                <BrandGlassReveal
                  loop={false}
                  speed={1.55}
                  tileSize={280}
                  tuning={{ present: 2.0, startZoom: 2.1 }}
                  onComplete={handleReveal}
                  className="site-loader__canvas"
                  label={`${CLINIC.name} logo reveal`}
                />
              )}
            </div>

            <div className="site-loader__brand">
              <span className="site-loader__wordmark">{CLINIC.name}</span>
              <span className="site-loader__tagline">Dental · Skin · Hair · PMU</span>
            </div>
          </div>

          <div className="site-loader__hint" aria-hidden="true">
            Tap or scroll to enter
          </div>
        </aside>
      )}
    </SiteLoaderContext.Provider>
  );
}

export default SiteLoaderProvider;
