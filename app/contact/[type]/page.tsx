import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, Section } from "@/components/ui";
import { forms, type FormType } from "@/lib/forms";
import { pageMeta } from "@/lib/site";

const types = ["consultation", "school", "parent", "corporate"] as const satisfies FormType[];
const find = (type: string) => types.find((t) => t === type);

export const generateStaticParams = () => types.map((type) => ({ type }));

export async function generateMetadata({ params }: PageProps<"/contact/[type]">) {
  const type = find((await params).type);
  return type ? pageMeta(forms[type].title, forms[type].intro, `/contact/${type}`) : {};
}

export default async function Page({ params }: PageProps<"/contact/[type]">) {
  const type = find((await params).type);
  if (!type) notFound();
  return (
    <>
      <PageHero title={forms[type].title} intro={forms[type].intro} crumbs={[{ label: "Contact us", href: "/contact" }]} />
      <Section tone="soft">
        <EnquiryForm type={type} />
      </Section>
    </>
  );
}
