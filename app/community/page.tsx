import EnquiryForm from "@/components/EnquiryForm";
import { FeatureGrid, Heading, PageHero, Section } from "@/components/ui";
import { forms } from "@/lib/forms";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Community and social impact", "Learn, reflect and give back with the Excellence Ecosystem community.", "/community");

export default function Page() {
  return (
    <>
      <PageHero title="Community and social impact" intro="Giving back is part of gratitude. Our community is a place to learn together, reflect and contribute." primary={{ label: "Register your interest", href: "#register" }} />
      <Section>
        <Heading title="What we want to build together" />
        <FeatureGrid items={[
          { title: "Awareness", text: "Open conversations about health, wealth, relationships and gratitude." },
          { title: "Support for children", text: "Encouraging handwriting, confidence and self-expression with schools and parents." },
          { title: "Contribution", text: "Local initiatives that let members share their time and skills." },
        ]} />
      </Section>
      <Section tone="soft" id="register">
        <Heading title="Join the community" intro={forms.community.intro} />
        <EnquiryForm type="community" />
      </Section>
    </>
  );
}
