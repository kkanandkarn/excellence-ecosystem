import { notFound } from "next/navigation";
import { HourPlan } from "@/components/HourOfPower";
import { CheckList, CtaBand, FeatureGrid, Heading, Notice, PageHero, Section, Split } from "@/components/ui";
import { getPillar, pillars } from "@/lib/pillars";
import { pageMeta } from "@/lib/site";

export const generateStaticParams = () => pillars.map((p) => ({ slug: p.key }));

export async function generateMetadata({ params }: PageProps<"/dimensions/[slug]">) {
  const p = getPillar((await params).slug);
  return p ? pageMeta(p.name, p.summary, `/dimensions/${p.key}`) : {};
}

const scope: Record<string, string> = {
  health: "Our health content is wellness education and lifestyle guidance. It is not medical advice, diagnosis or treatment. Speak to a qualified professional about any medical concern.",
  wealth: "Our wealth content is financial awareness and mindset education. It is not investment, tax or legal advice. Speak to a qualified adviser before making financial decisions.",
  relationships: "Our relationship content covers awareness and communication skills. It is not clinical counselling. If you feel unsafe or need specialist support, please contact a qualified service.",
  gratitude: "Our gratitude content supports reflection and everyday wellbeing. It does not replace professional mental health care.",
};

export default async function Page({ params }: PageProps<"/dimensions/[slug]">) {
  const p = getPillar((await params).slug);
  if (!p) notFound();
  const name = p.name.toLowerCase();
  return (
    <>
      <PageHero title={p.name} intro={p.summary} crumbs={[{ label: "Four dimensions", href: "/dimensions" }]} primary={{ label: "Is this your priority?", href: "/discover-your-priority" }} />
      <Section>
        <Split title="Areas you can develop" intro={p.intro}>
          <CheckList items={p.areas} cols={2} />
        </Split>
      </Section>
      <Section tone="soft">
        <Heading title={`An Hour of Power for ${name}`} intro="Use it when this is your active Growth Pillar." />
        <HourPlan pillar={p} />
      </Section>
      <Section>
        <Split title="Where progress may ripple" intro="Possible positive effects, not guaranteed outcomes.">
          <CheckList items={p.spill} />
        </Split>
      </Section>
      <Section tone="soft">
        <Heading title="Set yourself up to practise" />
        <FeatureGrid items={[
          { title: "Environment", text: p.eee.environment },
          { title: "Ecosystem", text: p.eee.ecosystem },
          { title: "Execution", text: p.eee.execution },
        ]} />
      </Section>
      <Section>
        <Heading title="The other three dimensions" />
        <FeatureGrid items={pillars.filter((x) => x !== p).map((x) => ({ title: x.name, text: x.summary, href: `/dimensions/${x.key}` }))} />
      </Section>
      <Section tone="soft">
        <Notice title="Professional scope" text={scope[p.key]} />
      </Section>
      <CtaBand title={`Want to focus on ${name}?`} primary={{ label: "Book a consultation", href: "/contact/consultation" }} secondary={{ label: "Personal transformation", href: "/personal-transformation" }} />
    </>
  );
}
