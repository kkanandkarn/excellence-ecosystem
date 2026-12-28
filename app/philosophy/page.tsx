import MultiplierExplorer from "@/components/MultiplierExplorer";
import { CtaBand, FeatureGrid, Heading, PageHero, Section, Split } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Our philosophy", "Balanced excellence across health, wealth, relationships and gratitude, developed one priority at a time.", "/philosophy");

export default function Page() {
  return (
    <>
      <PageHero title="Our philosophy" intro="One life. Four dimensions. One priority at a time. These ideas shape everything we do." primary={{ label: "Explore One Pillar at a Time", href: "/one-pillar-at-a-time" }} />
      <Section>
        <Split title="Balance over single-minded success" action={{ label: "The Rarest of the Rare", href: "/philosophy/rarest-of-the-rare" }}>
          A person may have wealth but struggle with health. Another may enjoy close relationships but feel financially insecure. We believe a fulfilling life comes from consciously developing all four dimensions, with full attention on one at a time.
        </Split>
      </Section>
      <Section tone="soft">
        <Heading title="The ideas behind our work" />
        <FeatureGrid items={[
          { title: "One Pillar at a Time", text: "Why focused transformation works better than changing everything together.", href: "/one-pillar-at-a-time" },
          { title: "Strength and Growth Pillars", text: "Begin with what works, then choose what comes next.", href: "/philosophy/strength-and-growth" },
          { title: "The Multiplier Effect", text: "How progress in one dimension may influence the others.", href: "/philosophy/multiplier-effect" },
          { title: "Hour of Power", text: "One hour to learn, visualise and act on your priority.", href: "/hour-of-power" },
          { title: "The E.E.E. Framework", text: "Environment, ecosystem and execution that support practice.", href: "/philosophy/eee-framework" },
          { title: "The Practice Principle", text: "Think it. Visualise it. Practise it. Become it.", href: "/philosophy/practice-principle" },
        ]} />
      </Section>
      <Section>
        <Heading title="Four dimensions, always connected" />
        <MultiplierExplorer />
      </Section>
      <CtaBand title="Recognise your strength. Identify your next priority." primary={{ label: "Discover your priority", href: "/discover-your-priority" }} />
    </>
  );
}
