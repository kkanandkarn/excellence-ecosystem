import HourOfPower from "@/components/HourOfPower";
import { CtaBand, Heading, PageHero, Section, Split, Steps } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Hour of Power", "One hour, three activities and one step towards transformation: 20 minutes each to learn, visualise and act.", "/hour-of-power");

export default function Page() {
  return (
    <>
      <PageHero title="Hour of Power" intro="One hour. Three powerful activities. One step towards transformation, always in support of your chosen Growth Pillar." primary={{ label: "Find your priority first", href: "/discover-your-priority" }} />
      <Section>
        <Heading title="How the hour works" />
        <Steps cols={3} items={[
          { title: "Learn", text: "20 minutes with one useful idea about your priority." },
          { title: "Visualise", text: "20 minutes picturing the direction you want to move in." },
          { title: "Activity", text: "20 minutes of purposeful action you can repeat." },
        ]} />
      </Section>
      <Section tone="soft">
        <Heading title="Plan it for one dimension" intro="Choose your current priority to see an example." />
        <HourOfPower />
      </Section>
      <Section>
        <Split title="Prefer a different balance?" intro="One full hour. One selected dimension. Personalised execution.">
          The standard format is a starting point. You can spend the whole hour on a single activity, or change the split to suit your dimension and needs. It can be daily or scheduled, as long as it stays focused on one priority.
        </Split>
      </Section>
      <CtaBand title="One hour. One priority. Purposeful practice." primary={{ label: "Plan yours with a consultation", href: "/contact/consultation" }} secondary={{ label: "The Practice Principle", href: "/philosophy/practice-principle" }} />
    </>
  );
}
