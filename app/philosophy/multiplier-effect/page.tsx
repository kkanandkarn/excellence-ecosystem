import MultiplierExplorer from "@/components/MultiplierExplorer";
import { CheckList, CtaBand, Heading, Notice, PageHero, Section, Split } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("The Multiplier Effect", "The four dimensions are connected. A change in one can create ripple effects across the others.", "/philosophy/multiplier-effect");

export default function Page() {
  return (
    <>
      <PageHero title="The Multiplier Effect" intro="The four dimensions are not isolated compartments. A change in one can influence how you think, decide and relate to others." crumbs={[{ label: "Our philosophy", href: "/philosophy" }]} />
      <Section>
        <Heading title="Follow the ripple" intro="Choose a dimension to see examples of where progress might spread." />
        <MultiplierExplorer />
      </Section>
      <Section tone="soft">
        <Split title="The Butterfly Effect" intro="We use it as an analogy: a small, meaningful change can influence a larger system.">
          A decision to improve health may lead to better sleep, more energy, greater discipline and improved daily productivity. One focused change can begin a series of connected ones.
        </Split>
      </Section>
      <Section>
        <Split title="The compounding effect" intro="Small actions. Consistent practice. Compounding progress.">
          <CheckList items={pillars.map((p) => p.compounding)} />
        </Split>
      </Section>
      <Section tone="soft">
        <Notice title="Possible, not promised" text="Positive spillover depends on each person's circumstances and practice. We help you look for it during reviews, but we never present it as automatic or guaranteed." />
      </Section>
      <CtaBand title="Start with one meaningful action" primary={{ label: "Discover your priority", href: "/discover-your-priority" }} secondary={{ label: "Plan an Hour of Power", href: "/hour-of-power" }} />
    </>
  );
}
