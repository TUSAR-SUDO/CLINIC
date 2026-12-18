"use client";

import { usePathname } from "next/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";

const WHATSAPP_URL =
  "https://wa.me/919692485602?text=" +
  encodeURIComponent(
    "Hello Aesthédent Clinic, I would like to book a consultation or ask a question.",
  );

export default function WhatsAppFloat() {
  const pathname = usePathname();

  // /contact already has a dedicated Send on WhatsApp booking card.
  if (pathname === "/contact") return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="WhatsApp Us — Chat with Aesthédent Clinic"
      onClick={() => trackWhatsAppClick("floating_cta")}
    >
      <span className="wa-float__badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.94.55 3.76 1.52 5.3L2 22l4.86-1.52A9.93 9.93 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm5.8 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      </span>
      <span className="wa-float__text">WhatsApp Us</span>
    </a>
  );
}
