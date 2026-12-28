import ChildCare from "@mui/icons-material/ChildCareOutlined";
import CoPresent from "@mui/icons-material/CoPresentOutlined";
import FamilyRestroom from "@mui/icons-material/FamilyRestroomOutlined";
import School from "@mui/icons-material/SchoolOutlined";
import EnquiryForm from "@/components/EnquiryForm";
import { CheckList, FeatureGrid, Heading, Notice, PageHero, Section, Split } from "@/components/ui";
import { forms } from "@/lib/forms";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Schools and child development", "Partnering with school management, teachers and parents to support children's handwriting, confidence and self-expression.", "/schools");

export default function Page() {
  return (
    <>
      <PageHero title="Schools and child development" intro="Understanding children. Supporting potential. Partnering with schools and parents through handwriting awareness, Graphology and structured practice." primary={{ label: "Request a school meeting", href: "/contact/school" }} secondary={{ label: "Send a parent enquiry", href: "/contact/parent" }} />
      <Section>
        <Heading title="Four partners in every child's growth" intro="Children benefit most when the adults around them work together. Each group has its own programme." />
        <FeatureGrid cols={4} items={[
          { title: "School management", text: "Customised workshops and school-wide initiatives.", href: "/schools/management", icon: <School fontSize="large" /> },
          { title: "Teachers", text: "Awareness, observation and positive communication.", href: "/schools/teachers", icon: <CoPresent fontSize="large" /> },
          { title: "Parents", text: "Practical ways to support development at home.", href: "/schools/parents", icon: <FamilyRestroom fontSize="large" /> },
          { title: "Children", text: "Age-appropriate handwriting and confidence activities.", href: "/schools/handwriting", icon: <ChildCare fontSize="large" /> },
        ]} />
      </Section>
      <Section tone="soft">
        <Split title="Start small or plan the year" intro="Choose the format that suits your calendar. We tailor the content with you.">
          <CheckList cols={2} items={["Introductory awareness seminars", "Teacher workshops", "Parent orientation sessions", "Child handwriting development sessions", "Customised school programmes", "Periodic follow-up and feedback"]} />
        </Split>
      </Section>
      <Section>
        <Split title="Child safeguarding and consent" intro="These commitments apply to every school engagement.">
          <Notice title="Our commitments" items={["We obtain school approval and appropriate parent or guardian consent.", "Activities are age-appropriate.", "Handwriting samples and personal information are protected.", "Names, handwriting and reports are not displayed publicly without permission.", "Graphology is not used for admissions, grading, discipline or psychological diagnosis.", "Developmental or clinical concerns are referred to appropriately qualified professionals."]} />
        </Split>
      </Section>
      <Section tone="soft" id="enquiry">
        <Heading title="Bring Excellence Ecosystem to your school" intro={forms.school.intro} />
        <EnquiryForm type="school" />
      </Section>
    </>
  );
}
