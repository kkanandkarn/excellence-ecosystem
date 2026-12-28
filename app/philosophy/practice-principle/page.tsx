import { CheckList, CtaBand, Heading, PageHero, Section, Split, Steps } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("The Practice Principle", "Think it. Visualise it. Practise it. Become it. Knowledge can guide you; practice can change you.", "/philosophy/practice-principle");

export default function Page() {
  return (
    <>
      <PageHero title="The Practice Principle" intro="Knowledge can guide you. Practice can change you." crumbs={[{ label: "Our philosophy", href: "/philosophy" }]} />
      <Section>
        <Heading title="From thought to habit" intro="Thoughts and visualisation set a direction. Purposeful, repeated action is what moves you along it." />
        <Steps items={[
          { title: "Think it", text: "Learn about your selected priority and decide what matters." },
          { title: "Visualise it", text: "Picture the direction you want in ordinary, daily detail." },
          { title: "Practise it", text: "Take one action that supports it, then repeat it." },
          { title: "Become it", text: "Let consistency turn the action into part of who you are." },
        ]} />
      </Section>
      <Section tone="soft">
        <Split title="What we help you practise" intro="Always in support of one active Growth Pillar.">
          <CheckList cols={2} items={["Awareness of thoughts and behaviour", "Visualisation", "Purposeful action", "Consistency", "Habit formation", "Accountability", "Personal responsibility"]} />
        </Split>
      </Section>
      <CtaBand title="Put the principle into one hour" primary={{ label: "Experience your Hour of Power", href: "/hour-of-power" }} secondary={{ label: "Explore One Pillar at a Time", href: "/one-pillar-at-a-time" }} />
    </>
  );
}
