/**
 * Privacy-safe conversion tracking helpers for Aesthédent Clinic.
 *
 * Healthcare privacy rule (SEO Masterclass M10):
 * NEVER send patient names, phone numbers, or medical concerns into
 * `dataLayer`, GA4 parameters, or tracking URLs. Only send non-identifying
 * interaction metadata (`location`, `service_wing`, `page_path`).
 */

type AnalyticsEventName = "click_call" | "click_whatsapp";

interface ConversionEventPayload {
  event: AnalyticsEventName;
  location: string;
  service_wing?: string;
  page_path: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function pushEvent(
  event: AnalyticsEventName,
  location: string,
  serviceWing?: string,
) {
  if (typeof window === "undefined") return;

  const payload: ConversionEventPayload = {
    event,
    location,
    page_path: window.location.pathname,
    ...(serviceWing ? { service_wing: serviceWing } : {}),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload as unknown as Record<string, unknown>);
}

export function trackCallClick(location: string, serviceWing?: string) {
  pushEvent("click_call", location, serviceWing);
}

export function trackWhatsAppClick(location: string, serviceWing?: string) {
  pushEvent("click_whatsapp", location, serviceWing);
}
