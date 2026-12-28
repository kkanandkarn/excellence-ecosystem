import Typography from "@mui/material/Typography";
import MultiplierExplorer from "@/components/MultiplierExplorer";
import PillarModel from "@/components/PillarModel";
import { CheckList, FeatureGrid, Heading, PageHero, Section, Split, Steps } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("One Pillar at a Time", "The power of focused transformation: recognise one strength, choose one priority and practise consistently.", "/one-pillar-at-a-time");

export default function Page() {
  return (
    <>
      <PageHero title="One Pillar at a Time" intro="The power of focused transformation. You do not have to change everything at once. Start with what is strong, then choose one area to strengthen next." primary={{ label: "Discover your life priority", href: "/discover-your-priority" }} secondary={{ label: "Hour of Power", href: "/hour-of-power" }} aside={<PillarModel />} />
      <Section>
        <Split title="Every life starts from a different place" action={{ label: "Strength and Growth Pillars", href: "/philosophy/strength-and-growth" }}>
          <Typography sx={{ mb: 2 }}>At any stage, one dimension may already be a source of strength. Another may need attention because of a challenge, an unmet need, a desire or an aspiration.</Typography>
          <Typography sx={{ mb: 2 }}>Your <strong>Strength Pillar</strong> is what already works. We build upon it rather than looking only at what is missing.</Typography>
          <Typography>Your <strong>Growth Pillar</strong> is the one dimension you choose to work on next. There is no compulsory sequence, and you help identify the most meaningful starting point.</Typography>
        </Split>
      </Section>
      <Section tone="soft">
        <Split title="Why only one?" intro="Trying to change everything together can divide attention, dilute effort and make consistency difficult.">
          <CheckList cols={2} items={["Attention becomes clearer", "Goals become more specific", "Action is easier to organise", "Progress is easier to observe", "Practice becomes more consistent", "Accountability becomes more focused"]} />
        </Split>
      </Section>
      <Section>
        <Heading title="One change can reach further" intro="This is the most important part of our philosophy: the four dimensions are interconnected." />
        <MultiplierExplorer />
      </Section>
      <Section tone="soft">
        <Heading title="Small changes build on each other" intro="Like the butterfly effect, one meaningful change can influence a larger system. Repeated over time, it can compound." />
        <FeatureGrid cols={4} items={pillars.map((p) => ({ title: p.name, text: p.compounding }))} />
      </Section>
      <Section>
        <Split title="What happens to the other two?" intro="One active priority at a time. Four dimensions always in view.">
          <Typography sx={{ mb: 2 }}>The remaining dimensions are never ignored. As you progress, we review whether:</Typography>
          <CheckList items={["Your Strength Pillar is being maintained", "Other dimensions are experiencing positive spillover", "New challenges or aspirations have emerged", "Your priorities have changed"]} />
          <Typography sx={{ mt: 2 }}>They may begin to realign as your habits, confidence and circumstances change. This is possible, not automatic or guaranteed.</Typography>
        </Split>
      </Section>
      <Section tone="navy">
        <Heading title="Our transformation model" />
        <Steps items={[
          { title: "Strength", text: "Identify what is already working in your life." },
          { title: "Priority", text: "Identify the one dimension that needs attention next." },
          { title: "Focus", text: "Direct your attention and resources towards it." },
          { title: "Practice", text: "Take purposeful, consistent action." },
          { title: "Multiplier effect", text: "Observe possible positive changes in connected areas." },
          { title: "Realignment", text: "Review the balance of all four dimensions." },
          { title: "Next priority", text: "Select the next meaningful area when you are ready." },
        ]} />
      </Section>
      <Section tone="soft">
        <Split title="Discover your strength. Identify your next priority." action={{ label: "Discover your life priority", href: "/discover-your-priority" }}>
          Give one pillar focused attention, create the right environment and practise consistently. One meaningful change can influence many other parts of your life.
        </Split>
      </Section>
    </>
  );
}
