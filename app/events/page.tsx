import { CtaBand, FeatureGrid, Heading, Notice, PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Events and workshops", "Workshops and sessions for individuals, schools and organisations.", "/events");

export default function Page() {
  return (
    <>
      <PageHero title="Events and workshops" intro="Sessions for individuals, schools and organisations, arranged on request." />
      <Section>
        <Notice title="No public events are scheduled right now" text="Dates will appear here once they are confirmed. You can request a session at any time." />
      </Section>
      <Section tone="soft">
        <Heading title="Sessions you can request" />
        <FeatureGrid items={[
          { title: "For individuals", text: "Group workshops on choosing a priority and practising it.", href: "/contact/consultation" },
          { title: "For schools", text: "Awareness seminars, teacher workshops and parent orientations.", href: "/contact/school" },
          { title: "For organisations", text: "Introductory, half-day, full-day and online workshops.", href: "/contact/corporate" },
        ]} />
      </Section>
      <CtaBand title="Hear about community sessions" primary={{ label: "Join the community", href: "/community" }} />
    </>
  );
}
