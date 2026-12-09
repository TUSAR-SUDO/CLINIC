import Hero from "@/components/hero/Hero";
import FaceRevealSection from "@/components/FaceRevealSection";
import HomeSections from "@/components/home/HomeSections";

/**
 * The clinic entity, both doctors and the website are described once in the root
 * layout (@/lib/seo), so this page does not repeat them.
 *
 * TODO(clinic): add openingHoursSpecification once the hours on the prescription
 * pad are confirmed with the clinic.
 */
export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <FaceRevealSection />
        <HomeSections />
      </main>
    </>
  );
}
