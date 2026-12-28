import { CheckList, CtaBand, FeatureGrid, Heading, Notice, PageHero, Section, Split, Steps } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Personal transformation", "Consultations, coaching and development planning structured around one active priority at a time.", "/personal-transformation");

export default function Page() {
  return (
    <>
      <PageHero title="Personal transformation" intro="Consultations and coaching structured around one active priority at a time, chosen by you and reviewed with you." primary={{ label: "Book a consultation", href: "/contact/consultation" }} secondary={{ label: "Discover your priority", href: "/discover-your-priority" }} />
      <Section>
        <Split title="Who it is for">
          <CheckList items={["You want to change something important but feel pulled in several directions.", "You know what to do and struggle to practise it consistently.", "You are doing well in one area and want to strengthen another.", "You want structure, reflection and someone to be accountable to."]} />
        </Split>
      </Section>
      <Section tone="soft">
        <Heading title="Ways to work with us" />
        <FeatureGrid items={[
          { title: "One-to-one consultations", text: "Talk through your current situation and choose a clear starting point." },
          { title: "Personalised coaching", text: "Ongoing support to practise, observe and adjust." },
          { title: "Goal-setting and accountability", text: "Turn a broad aspiration into actions you can follow through." },
          { title: "Lifestyle and wellness guidance", text: "Education and encouragement for healthier routines." },
          { title: "Individual development planning", text: "A written plan for one Growth Pillar, with review points." },
          { title: "Group workshops", text: "Learn and practise alongside others." },
          { title: "Graphology and Graphotherapy", text: "Handwriting-based reflection and structured practice.", href: "/graphology" },
          { title: "Signature Astrology", text: "Optional astrology-based reflection and signature design.", href: "/signature-astrology" },
          { title: "Hour of Power", text: "A simple format for practising between sessions.", href: "/hour-of-power" },
        ]} />
      </Section>
      <Section>
        <Heading title="How an engagement works" />
        <Steps items={[
          { title: "Recognise", text: "Name your existing Strength Pillar." },
          { title: "Choose", text: "Identify one Growth Pillar." },
          { title: "Define", text: "Set a meaningful personal goal." },
          { title: "Support", text: "Build the right environment and ecosystem." },
          { title: "Practise", text: "Follow an action-based plan." },
          { title: "Review", text: "Look at progress and possible spillover." },
          { title: "Revisit", text: "Reconsider priorities when the time is right." },
        ]} />
      </Section>
      <Section tone="soft">
        <Notice title="Professional scope" items={["Our work is education, coaching and personal development. It does not replace medical, psychological, legal or financial advice.", "Results depend on your circumstances and practice, and are never guaranteed.", "Scope and fees are explained before you commit."]} />
      </Section>
      <CtaBand title="Start with one meaningful change" primary={{ label: "Book a consultation", href: "/contact/consultation" }} />
    </>
  );
}
