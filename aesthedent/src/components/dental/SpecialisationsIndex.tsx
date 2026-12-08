import { Reveal } from "@/components/motion/Reveal";
import { DENTAL_SPECIALIZATIONS } from "@/lib/dental";

export default function SpecialisationsIndex() {
  return (
    <section
      id="dental-specialisations"
      className="specialisations"
      aria-labelledby="dental-specialisations-title"
    >
      <div className="specialisations__container">
        <Reveal className="specialisations__head">
          <p className="specialisations__kicker">EIGHTEEN AREAS OF DENTAL CARE</p>
          <h2 className="specialisations__title" id="dental-specialisations-title">
            Dental <em>specialisations.</em>
          </h2>
          <p className="specialisations__lede">
            Everything we treat, in one place — from a routine check-up to full
            mouth rehabilitation. Call the clinic and we will help you find the
            right appointment.
          </p>
        </Reveal>

        <ol className="specialisations__list">
          {DENTAL_SPECIALIZATIONS.map((name, index) => (
            <li className="specialisations__item" key={name}>
              <span className="specialisations__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="specialisations__name">{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
