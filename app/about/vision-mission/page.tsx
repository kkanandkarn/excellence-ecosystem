import { CheckList, CtaBand, PageHero, Section, Split } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Vision and mission", "What Excellence Ecosystem is working towards, and the principles that guide how we do it.", "/about/vision-mission");

export default function Page() {
  return (
    <>
      <PageHero title="Vision and mission" intro="Balanced excellence should be something people can practise, wherever they are starting from." crumbs={[{ label: "About us", href: "/about" }]} />
      <Section>
        <Split title="Our vision">
          An ecosystem where individuals, children, families, educational institutions and organisations can learn, reflect and practise positive development across health, wealth, relationships and gratitude.
        </Split>
      </Section>
      <Section tone="soft">
        <Split title="Our mission">
          <CheckList items={["Help each person recognise a strength and choose one meaningful priority.", "Turn good intentions into consistent practice through environment, ecosystem and execution.", "Partner with schools, teachers and parents to support children's confidence and self-expression.", "Help organisations develop people through communication, awareness and wellbeing."]} />
        </Split>
      </Section>
      <Section>
        <Split title="How we hold ourselves to it">
          <CheckList items={["We build on strengths, not only weaknesses.", "The individual stays involved in every choice.", "We seek informed consent and protect confidentiality.", "We are honest about professional scope and never guarantee results."]} />
        </Split>
      </Section>
      <CtaBand title="Build excellence. Practise greatness." primary={{ label: "Meet the co-founders", href: "/about" }} secondary={{ label: "Our philosophy", href: "/philosophy" }} />
    </>
  );
}
