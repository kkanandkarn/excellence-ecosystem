import Typography from "@mui/material/Typography";
import { CtaBand, FeatureGrid, Heading, Notice, PageHero, Section, Split } from "@/components/ui";
import { pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("The Rarest of the Rare", "Not the best in one dimension, but consciously developing all four: health, wealth, relationships and gratitude.", "/philosophy/rarest-of-the-rare");

export default function Page() {
  return (
    <>
      <PageHero title="The Rarest of the Rare" intro="It is not about being the best in one dimension. It is about consciously developing all four dimensions of life." crumbs={[{ label: "Our philosophy", href: "/philosophy" }]} primary={{ label: "Discover your priority", href: "/discover-your-priority" }} />
      <Section>
        <Heading title="Four dimensions, equally important" />
        <FeatureGrid cols={4} items={pillars.map((p) => ({ title: p.name, text: p.summary, href: `/dimensions/${p.key}` }))} />
      </Section>
      <Section tone="soft">
        <Split title="The illustrative 25% model" intro="Suppose a person aims for the top 25% in each of the four dimensions.">
          <Typography sx={{ fontSize: { xs: "1.375rem", md: "1.75rem" }, fontWeight: 600, letterSpacing: "-0.01em" }}>25% × 25% × 25% × 25%</Typography>
          <Typography sx={{ fontSize: { xs: "2.5rem", md: "3.5rem" }, fontWeight: 600, letterSpacing: "-0.025em", mb: 3 }}>= 0.390625%</Typography>
          <Notice title="An educational illustration" text="This probability model communicates the idea of balanced excellence. It is not a verified population statistic or a scientific estimate of how many people achieve balanced success." />
        </Split>
      </Section>
      <CtaBand title="The Rarest of the Rare is not a destination. It is a practice." primary={{ label: "Explore One Pillar at a Time", href: "/one-pillar-at-a-time" }} />
    </>
  );
}
