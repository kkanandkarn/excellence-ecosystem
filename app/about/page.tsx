import Typography from "@mui/material/Typography";
import { FounderCards } from "@/components/Founders";
import { CtaBand, FeatureGrid, Heading, PageHero, Section, Split } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("About us", "Excellence Ecosystem is a human development, consultancy, coaching and organisational development initiative.", "/about");

export default function Page() {
  return (
    <>
      <PageHero title="About us" intro="We help individuals and organisations develop excellence through self-awareness, a clear priority, focused action and consistent practice." primary={{ label: "Our vision and mission", href: "/about/vision-mission" }} secondary={{ label: "Contact us", href: "/contact" }} />
      <Section>
        <Split title="An ecosystem for positive development">
          <Typography sx={{ mb: 2 }}>Excellence Ecosystem Pvt. Ltd. brings together human development, consultancy, coaching and organisational development.</Typography>
          <Typography sx={{ mb: 2 }}>We create a setting where individuals, children, families, schools and organisations can learn, reflect and practise. Performance matters to us, but we see it as an outcome of developing health, wealth, relationships and gratitude.</Typography>
          <Typography>Everyone starts from a different place. That is why we work on one active priority at a time, chosen with you.</Typography>
        </Split>
      </Section>
      <Section tone="soft">
        <Heading title="Three areas of work" />
        <FeatureGrid items={[
          { title: "Individual transformation", text: "Personal development, wellness guidance and priority-based coaching.", href: "/personal-transformation" },
          { title: "Schools and child development", text: "Handwriting, awareness and engagement with management, teachers and parents.", href: "/schools" },
          { title: "Corporate and organisational development", text: "HR workshops, leadership, communication and workplace wellbeing.", href: "/corporate" },
        ]} />
      </Section>
      <Section>
        <Heading title="Meet the co-founders" intro="Two co-founders. Complementary expertise. One shared mission." />
        <FounderCards />
      </Section>
      <CtaBand title="We don't promise perfection. We partner in your journey towards balanced excellence." primary={{ label: "Explore our philosophy", href: "/philosophy" }} />
    </>
  );
}
