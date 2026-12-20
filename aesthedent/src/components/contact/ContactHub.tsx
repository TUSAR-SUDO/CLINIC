"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Clock, CreditCard, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getClinicOpenState, type ClinicOpenState } from "@/lib/clinic";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";

const MAPS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Plot+No.+767,+Lingaraj+Temple+Road,+Giani+Zail+Singh+Road,+Old+Town,+Bhubaneswar+751002";

const DEPARTMENTS = ["Dental", "Skin", "Hair", "PMU"] as const;
const SESSIONS = [
  "Morning (9:30 AM – 1:30 PM)",
  "Evening (4:30 PM – 8:30 PM)",
] as const;

export default function ContactHub() {
  const [status, setStatus] = useState<ClinicOpenState>({
    isOpen: false,
    label: "Clinic hours",
    detail: CLINIC.hours.morning.label,
  });
  const [department, setDepartment] = useState<(typeof DEPARTMENTS)[number]>("Dental");
  const [session, setSession] = useState<(typeof SESSIONS)[number]>(SESSIONS[0]);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const update = () => setStatus(getClinicOpenState());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const waMessage = encodeURIComponent(
    `Hello Aesthédent Clinic, I would like to book a ${department} consultation during the ${session}.${patientName.trim() ? ` Name: ${patientName.trim()}.` : ""}`,
  );
  const waHref = `https://wa.me/919692485602?text=${waMessage}`;

  return (
    <main id="main" className="cnt-page">
      <section className="cnt-hero">
        <div className="cnt-shell">
          <div className="cnt-hero__card">
            <div>
              <p className="cnt-eyebrow">Visit or Message · Old Town</p>
              <h1 className="cnt-title">
                Calm consultations, <em>easy to reach.</em>
              </h1>
              <p className="cnt-sub">
                Book your dental, skin, hair, or PMU appointment by phone or WhatsApp, or
                visit us in Old Town, Bhubaneswar.
              </p>
            </div>

            <div className="cnt-status-pill" aria-live="polite">
              <span className={`cnt-dot${status.isOpen ? " is-open" : ""}`} aria-hidden="true" />
              <strong>{status.label}</strong>
              <span>· {status.detail}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cnt-main">
        <div className="cnt-shell">
          <div className="cnt-grid">
            {/* Quick WhatsApp Booking Builder */}
            <div className="cnt-panel">
              <div>
                <p className="cnt-eyebrow">Quick Booking</p>
                <h2 className="cnt-panel__title">Request an appointment via WhatsApp</h2>
              </div>

              <div>
                <span className="cnt-field-label">1. Choose Department</span>
                <div className="cnt-pills" role="radiogroup" aria-label="Choose department">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      className={`cnt-pill${department === dept ? " is-active" : ""}`}
                      onClick={() => setDepartment(dept)}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="cnt-field-label">2. Preferred Time</span>
                <div className="cnt-pills" role="radiogroup" aria-label="Preferred time">
                  {SESSIONS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`cnt-pill${session === slot ? " is-active" : ""}`}
                      onClick={() => setSession(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="cnt-name" className="cnt-field-label">
                  3. Your Name (Optional)
                </label>
                <input
                  id="cnt-name"
                  type="text"
                  className="cnt-input"
                  placeholder="Enter your name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                />
              </div>

              <div className="cnt-actions">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cnt-btn-primary"
                  onClick={() => trackWhatsAppClick("contact_hub", department)}
                >
                  <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href={CLINIC.phone.primaryHref}
                  className="cnt-btn-secondary"
                  onClick={() => trackCallClick("contact_hub", department)}
                >
                  <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Call {CLINIC.phone.primaryDisplay}</span>
                </a>
              </div>
            </div>

            {/* Confirmed Clinic Details */}
            <div className="cnt-panel">
              <div>
                <p className="cnt-eyebrow">Clinic Desk</p>
                <h2 className="cnt-panel__title">Hours, location &amp; payments</h2>
              </div>

              <div className="cnt-info-list">
                <div className="cnt-info-item">
                  <span className="cnt-info-icon" aria-hidden="true">
                    <MapPin size={16} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>Clinic Address</h3>
                    <p>
                      {CLINIC.address.line1}, {CLINIC.address.line2}, {CLINIC.address.city},{" "}
                      {CLINIC.address.state} {CLINIC.address.postalCode}
                    </p>
                  </div>
                </div>

                <div className="cnt-info-item">
                  <span className="cnt-info-icon" aria-hidden="true">
                    <Clock size={16} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>Clinic Hours</h3>
                    <p>
                      {CLINIC.hours.morning.label} &amp; {CLINIC.hours.evening.label}
                      <br />
                      {CLINIC.hours.closedDisplay}
                    </p>
                  </div>
                </div>

                <div className="cnt-info-item">
                  <span className="cnt-info-icon" aria-hidden="true">
                    <CreditCard size={16} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>Payments Accepted</h3>
                    <p>Card, QR (UPI), and Cash</p>
                  </div>
                </div>
              </div>

              <div className="cnt-actions">
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cnt-btn-secondary"
                >
                  <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
