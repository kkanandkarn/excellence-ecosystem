import PillarModel from "@/components/PillarModel";
import { CheckList, CtaBand, FeatureGrid, Heading, PageHero, Section, Split } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Strength and Growth Pillars", "Recognise the pillar that is already strong, then choose the one you want to strengthen next.", "/philosophy/strength-and-growth");

export default function Page() {
  return (
    <>
      <PageHero title="Strength and Growth Pillars" intro="Recognise what is already working. Then choose the one dimension that deserves your attention next." crumbs={[{ label: "Our philosophy", href: "/philosophy" }]} primary={{ label: "Discover your priority", href: "/discover-your-priority" }} aside={<PillarModel />} />
      <Section>
        <Heading title="Your Strength Pillar" intro="Everyone has an area with a relatively strong foundation. Yours might be:" />
        <FeatureGrid cols={4} items={pillars.map((p) => ({ title: p.name, text: p.strengthSign }))} />
      </Section>
      <Section tone="soft">
        <Split title="Your Growth Pillar" intro="This becomes your one active priority. It does not have to be your weakest area.">
          <CheckList items={["A problem area that needs improvement", "An immediate priority that cannot be ignored", "An unmet need", "A personal desire", "An aspiration or important life goal", "An area where you want greater satisfaction"]} />
        </Split>
      </Section>
      <Section>
        <Split title="There is no compulsory sequence" intro="The choice depends on your circumstances, interests, challenges, goals and readiness.">
          <CheckList items={["You may have good health and want to focus on wealth.", "You may be financially comfortable and want to improve relationships.", "You may have excellent relationships and want to improve health.", "You may have health and wealth, and want a deeper sense of gratitude and purpose."]} />
        </Split>
      </Section>
      <CtaBand title="Discover your strength. Identify your next priority." primary={{ label: "Discover your life priority", href: "/discover-your-priority" }} secondary={{ label: "The Multiplier Effect", href: "/philosophy/multiplier-effect" }} />
    </>
  );
}
