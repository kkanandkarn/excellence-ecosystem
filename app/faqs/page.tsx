import Faq from "@/components/Faq";
import { CtaBand, PageHero, Section, Split } from "@/components/ui";
import { faqs } from "@/lib/faqs";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Frequently asked questions", "Answers about One Pillar at a Time, consultations, Graphology, schools and corporate workshops.", "/faqs");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title="Frequently asked questions" intro="Straight answers about how we work, and what we do not claim." />
      <Section>
        <Split title="Before you get in touch" intro="If your question is not here, send it to us." action={{ label: "Contact us", href: "/contact" }}>
          <Faq items={faqs} />
        </Split>
      </Section>
      <CtaBand title="Not sure where to begin?" primary={{ label: "Discover your priority", href: "/discover-your-priority" }} />
    </>
  );
}
