import EnquiryForm from "@/components/EnquiryForm";
import { FeatureGrid, Heading, PageHero, Section } from "@/components/ui";
import { forms } from "@/lib/forms";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contact us", "Reach Excellence Ecosystem for consultations, school collaborations, corporate workshops and general questions.", "/contact");

export default function Page() {
  return (
    <>
      <PageHero title="Contact us" intro="Choose the enquiry that fits you best, or send a general question below." />
      <Section>
        <Heading title="What is your enquiry about?" />
        <FeatureGrid cols={4} items={[
          { title: "Personal consultation", text: "For individuals who want one-to-one support.", href: "/contact/consultation" },
          { title: "School collaboration", text: "For principals, management and teachers.", href: "/contact/school" },
          { title: "Parent enquiry", text: "For parents and guardians.", href: "/contact/parent" },
          { title: "Corporate enquiry", text: "For HR, L&D and business leaders.", href: "/contact/corporate" },
        ]} />
      </Section>
      <Section tone="soft">
        <Heading title={forms.general.title} intro={forms.general.intro} />
        <EnquiryForm type="general" />
      </Section>
    </>
  );
}
