import { CheckList, CtaBand, Notice, PageHero, Section, Split } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Testimonials", "How Excellence Ecosystem collects and shares participants' experiences.", "/testimonials");

export default function Page() {
  return (
    <>
      <PageHero title="Testimonials" intro="Experiences shared by the people, schools and organisations we work with." />
      <Section>
        <Notice title="No testimonials published yet" text="We only publish genuine feedback from participants who have given permission." />
      </Section>
      <Section tone="soft">
        <Split title="How we share stories" intro="Honest feedback is more useful than perfect feedback.">
          <CheckList items={["We ask for written consent before publishing.", "We do not publish children's names, handwriting or reports without permission.", "We do not present one person's experience as a guaranteed result."]} />
        </Split>
      </Section>
      <CtaBand title="Worked with us? Share your experience" primary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
