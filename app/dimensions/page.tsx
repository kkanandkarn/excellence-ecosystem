import { pillarIcons } from "@/components/pillarIcons";
import PillarModel from "@/components/PillarModel";
import { CtaBand, FeatureGrid, PageHero, Section, Split } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("The four dimensions of life", "Health, wealth, relationships and gratitude: four equally important dimensions of a fulfilling life.", "/dimensions");

export default function Page() {
  return (
    <>
      <PageHero title="The four dimensions of life" intro="Health, wealth, relationships and gratitude. Each matters equally, and each influences the others." />
      <Section>
        <FeatureGrid cols={2} items={pillars.map((p) => { const Icon = pillarIcons[p.key]; return { title: p.name, text: p.intro, href: `/dimensions/${p.key}`, icon: <Icon fontSize="large" /> }; })} />
      </Section>
      <Section tone="soft">
        <Split title="Four in view, one in focus" intro="Performance is an outcome of developing these dimensions, not a separate pillar. Try different combinations to see how the model works." action={{ label: "Explore One Pillar at a Time", href: "/one-pillar-at-a-time" }}>
          <PillarModel />
        </Split>
      </Section>
      <CtaBand title="Which dimension matters most to you now?" primary={{ label: "Discover your priority", href: "/discover-your-priority" }} />
    </>
  );
}
