import EnquiryForm from "@/components/EnquiryForm";
import { CheckList, FeatureGrid, Heading, Notice, PageHero, Section, Split, Steps } from "@/components/ui";
import { forms } from "@/lib/forms";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Corporate solutions", "Customised workshops for HR, leadership, wellness and employee development.", "/corporate");

export default function Page() {
  return (
    <>
      <PageHero title="Corporate solutions" intro="Understanding people. Developing potential. Strengthening organisations through workshops designed around your objectives." primary={{ label: "Send a corporate enquiry", href: "/contact/corporate" }} secondary={{ label: "HR and employee development", href: "/corporate/hr-employee-development" }} />
      <Section>
        <Heading title="What we offer organisations" />
        <FeatureGrid items={[
          { title: "Organisational development", text: "Personal effectiveness, accountability, execution and a positive workplace culture." },
          { title: "HR and employee development", text: "Engagement, communication and self-awareness workshops.", href: "/corporate/hr-employee-development" },
          { title: "Graphology and self-awareness", text: "Handwriting awareness, observation and reflective personal development.", href: "/corporate/graphology-workshops" },
          { title: "Graphotherapy-based practice", text: "Structured writing exercises for consistency, comfort and purposeful practice.", href: "/graphotherapy" },
          { title: "Signature Astrology and consultation", text: "Optional individual sessions on signature interpretation and design.", href: "/signature-astrology" },
          { title: "Corporate wellness", text: "Wellbeing, nutrition, lifestyle, mindfulness and stress-management awareness." },
          { title: "Leadership and team development", text: "Leadership, team building, communication and emotional intelligence awareness." },
        ]} />
      </Section>
      <Section tone="soft">
        <Split title="Flexible formats" intro="Final duration and content are agreed with your organisation.">
          <CheckList cols={2} items={["60 to 90 minute introductory sessions", "Half-day workshops", "Full-day workshops", "Customised HR programmes", "Employee engagement events", "Leadership and management sessions", "Online corporate workshops", "Optional one-to-one consultations"]} />
        </Split>
      </Section>
      <Section>
        <Heading title="How we work together" />
        <Steps cols={5} items={[
          { title: "Discover", text: "Understand your objectives." },
          { title: "Discuss", text: "Meet HR or decision-makers." },
          { title: "Customise", text: "Prepare a workshop structure." },
          { title: "Deliver", text: "Conduct the agreed session." },
          { title: "Review", text: "Collect feedback and plan ahead." },
        ]} />
      </Section>
      <Section tone="soft">
        <Split title="Privacy and ethics at work" intro="Employees should be able to take part, or decline, with confidence.">
          <Notice title="Our commitments" items={["Personal handwriting and signature activities are voluntary.", "We obtain informed consent before reviewing handwriting or signatures.", "Individual interpretations are not shared with HR or managers without explicit permission.", "Graphology and Signature Astrology are never used for hiring, performance ratings, promotions or discipline.", "Workshop feedback is kept separate from personal consultation information.", "Astrology-related material is an optional interpretive framework, not a scientific assessment."]} />
        </Split>
      </Section>
      <Section id="enquiry">
        <Heading title="Bring a new dimension of personal development to your organisation" intro={forms.corporate.intro} />
        <EnquiryForm type="corporate" />
      </Section>
    </>
  );
}
