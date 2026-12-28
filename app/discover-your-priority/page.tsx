import Assessment from "@/components/Assessment";
import { Heading, PageHero, Section, Steps } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Discover your life priority", "A short self-reflection to recognise your Strength Pillar and choose one Growth Pillar to work on next.", "/discover-your-priority");

export default function Page() {
  return (
    <>
      <PageHero title="Discover your life priority" intro="Answer four short steps to recognise what is already strong and choose one area to develop next. Your answers stay in this browser tab unless you decide to share them." />
      <Section tone="soft">
        <Assessment />
      </Section>
      <Section>
        <Heading title="The full journey" intro="The reflection covers the first four stages. Practice, review and growth follow from there." />
        <Steps items={[
          { title: "Identify", text: "Understand your current circumstances." },
          { title: "Recognise", text: "Identify an existing strength." },
          { title: "Prioritise", text: "Identify the most important growth area." },
          { title: "Choose", text: "Select one active priority." },
          { title: "Practise", text: "Create an action-based approach." },
          { title: "Review", text: "Observe progress and possible spillover." },
          { title: "Grow", text: "Revisit priorities as life evolves." },
        ]} />
      </Section>
    </>
  );
}
