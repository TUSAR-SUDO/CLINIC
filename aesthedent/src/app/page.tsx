import ConceptHomeHero from "@/components/home-concept/ConceptHomeHero";
import FaceRevealSection from "@/components/FaceRevealSection";

/**
 * The clinic entity, both doctors and the website are described once in the root
 * layout (@/lib/seo), so this page does not repeat them.
 */
export default function Home() {
  return (
    <main id="main">
      <ConceptHomeHero />
      <FaceRevealSection />
    </main>
  );
}
