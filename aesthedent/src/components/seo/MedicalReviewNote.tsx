import Link from "next/link";
import { CLINIC } from "@/lib/clinic";
import { SITE_LAST_UPDATED } from "@/lib/seo";

const FORMATTED_DATE = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${SITE_LAST_UPDATED}T00:00:00Z`));

/**
 * Visible E-E-A-T & YMYL medical review attribution matching `carePageNode`
 * JSON-LD (`reviewedBy` + `lastReviewed`). Uses factual, NMC/DCI-compliant
 * clinical suitability wording.
 */
export default function MedicalReviewNote({
  theme = "light",
}: {
  theme?: "light" | "dark";
}) {
  const leadDoctor = CLINIC.doctors[0];
  const isDark = theme === "dark";

  return (
    <aside
      aria-label="Clinical review and consultation note"
      className={
        isDark
          ? "border-t border-white/10 bg-[#141016] text-[#e9dfd9]"
          : "border-t border-[#421f36]/10 bg-[#faf6f3] text-[#3a2633]"
      }
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-xs leading-relaxed sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="opacity-85">
          <strong className="font-medium opacity-100">Medically reviewed by </strong>
          <Link
            href="/our-clinic#our-clinic-team"
            className="underline decoration-current/30 underline-offset-4 hover:decoration-current"
          >
            {leadDoctor.name}
          </Link>{" "}
          <span>
            (BDS, MPH · Regd. No. {leadDoctor.registration}) · Last updated{" "}
            <time dateTime={SITE_LAST_UPDATED}>{FORMATTED_DATE}</time>
          </span>
        </p>
        <p className="opacity-75 sm:max-w-md sm:text-right">
          Educational overview only. Suitability, treatment sequence, and outcomes
          are confirmed after an in-person clinical examination.
        </p>
      </div>
    </aside>
  );
}
