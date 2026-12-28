import { PageHero, Prose } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Disclaimer", "The professional scope and limits of Excellence Ecosystem's services and content.", "/disclaimer");

export default function Page() {
  return (
    <>
      <PageHero title="Disclaimer" intro="What our services and content are, and what they are not." />
      <Prose sections={[
        { title: "General guidance", body: ["Our content supports education and personal development. It does not replace medical, psychological, legal, financial or other professional advice."] },
        { title: "Self-reflection tool", body: ["Discover Your Life Priority is based on self-reported choices. It is not a scientific diagnosis or a validated psychological test."] },
        { title: "Graphology and Graphotherapy", body: ["Graphology is offered as a reflective activity. It is not a scientifically established method for assessing personality, intelligence, honesty, learning disability, psychological conditions or job suitability.", "Graphotherapy-based exercises are structured handwriting practice. They are not clinical therapy or medical treatment."] },
        { title: "Signature Astrology", body: ["Signature Astrology is an optional interpretive framework based on astrology. It is not scientific or evidence-based, and must not be used for employment decisions."] },
        { title: "The 25% model and spillover effects", body: ["The 25% calculation is an educational illustration, not a population statistic. Multiplier, butterfly and compounding effects describe possibilities, not guaranteed results."] },
      ]} />
    </>
  );
}
