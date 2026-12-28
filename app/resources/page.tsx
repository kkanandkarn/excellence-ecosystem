import { CtaBand, FeatureGrid, PageHero, Section } from "@/components/ui";
import { articles } from "@/lib/articles";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Resources and articles", "Short, practical reading for individuals, parents, schools and HR teams.", "/resources");

export default function Page() {
  return (
    <>
      <PageHero title="Resources and articles" intro="Short, practical reading for individuals, parents, schools and HR teams." />
      <Section>
        <FeatureGrid cols={2} items={articles.map((a) => ({ title: a.title, text: a.summary, href: `/resources/${a.slug}` }))} />
      </Section>
      <CtaBand title="Prefer to talk it through?" primary={{ label: "Book a consultation", href: "/contact/consultation" }} secondary={{ label: "Read the FAQs", href: "/faqs" }} />
    </>
  );
}
