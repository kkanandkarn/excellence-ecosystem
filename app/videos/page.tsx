import { FeatureGrid, Heading, Notice, PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Video gallery", "Talks, sessions and practice guides from Excellence Ecosystem.", "/videos");

export default function Page() {
  return (
    <>
      <PageHero title="Video gallery" intro="Talks, sessions and short practice guides from our co-founders." />
      <Section>
        <Notice title="Our first videos are on the way" text="Approved recordings will be published here. Until then, you can explore the same ideas in the guides below." />
      </Section>
      <Section tone="soft">
        <Heading title="Explore in the meantime" />
        <FeatureGrid items={[
          { title: "One Pillar at a Time", text: "See the model and try different combinations.", href: "/one-pillar-at-a-time" },
          { title: "Hour of Power", text: "Plan one focused hour for your priority.", href: "/hour-of-power" },
          { title: "Articles", text: "Short, practical reading for individuals, parents and HR.", href: "/resources" },
        ]} />
      </Section>
    </>
  );
}
