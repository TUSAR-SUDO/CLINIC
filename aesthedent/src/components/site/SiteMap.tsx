"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CLINIC } from "@/lib/clinic";
import { useNearViewport } from "@/lib/use-near-viewport";

const ADDRESS = `${CLINIC.address.line1}, ${CLINIC.address.line2}, ${CLINIC.address.city} ${CLINIC.address.postalCode}`;
const DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=16&ie=UTF8&iwloc=near&output=embed`;

export default function SiteMap() {
  const frameRef = useRef<HTMLDivElement>(null);
  const nearViewport = useNearViewport(frameRef, { rootMargin: "400px 0px" });
  const [userRequested, setUserRequested] = useState(false);
  const shouldLoadMap = nearViewport || userRequested;

  return (
    <section className="site-map" id="clinic-map" aria-labelledby="site-map-title">
      <div className="site-map__inner">
        <div className="site-map__copy">
          <p className="site-map__eyebrow">Find us</p>
          <h2 className="site-map__title" id="site-map-title">
            Old Town, <em>Bhubaneswar.</em>
          </h2>
          <p className="site-map__address">
            <MapPin size={16} strokeWidth={1.7} aria-hidden="true" />
            <span>
              {CLINIC.address.line1}, {CLINIC.address.line2},
              <br />
              {CLINIC.address.city}, {CLINIC.address.state}{" "}
              {CLINIC.address.postalCode}
            </span>
          </p>
          <a
            className="site-map__directions"
            href={DIRECTIONS_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="site-map__frame" ref={frameRef}>
          {shouldLoadMap ? (
            <iframe
              title={`Map showing ${CLINIC.name} at ${ADDRESS}`}
              src={EMBED_SRC}
              referrerPolicy="no-referrer-when-downgrade"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              allowFullScreen
            />
          ) : (
            <div className="site-map__placeholder">
              <div className="site-map__placeholder-grid" aria-hidden="true" />
              <div className="site-map__placeholder-pin" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.8} />
              </div>
              <p className="site-map__placeholder-title">{CLINIC.name}</p>
              <p className="site-map__placeholder-meta">
                {CLINIC.address.shortLine1} · {CLINIC.address.shortLine2}
              </p>
              <div className="site-map__placeholder-actions">
                <a
                  className="site-map__placeholder-link"
                  href={DIRECTIONS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="site-map__placeholder-btn"
                  onClick={() => setUserRequested(true)}
                >
                  Load interactive map
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
