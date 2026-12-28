import { notFound } from "next/navigation";
import { CtaBand, PageHero, Prose } from "@/components/ui";
import { articles } from "@/lib/articles";
import { pageMeta } from "@/lib/site";

const find = (slug: string) => articles.find((a) => a.slug === slug);

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">) {
  const a = find((await params).slug);
  return a ? pageMeta(a.title, a.summary, `/resources/${a.slug}`) : {};
}

export default async function Page({ params }: PageProps<"/resources/[slug]">) {
  const a = find((await params).slug);
  if (!a) notFound();
  return (
    <article>
      <PageHero title={a.title} intro={a.summary} crumbs={[{ label: "Resources", href: "/resources" }]} />
      <Prose sections={a.sections} />
      <CtaBand title="Take the next step" primary={a.cta} secondary={{ label: "More articles", href: "/resources" }} />
    </article>
  );
}
