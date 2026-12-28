import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { Service } from "@/lib/services";
import { CheckList, CtaBand, FeatureGrid, Heading, Notice, PageHero, Section, Split, Steps } from "./ui";

export default function ServicePage({ service: s }: { service: Service }) {
  return (
    <>
      <PageHero
        title={s.title}
        intro={s.description}
        crumbs={s.parent && [s.parent]}
        primary={s.cta}
        aside={
          <Card sx={{ borderColor: "transparent" }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h3" component="h2" gutterBottom>Who it is for</Typography>
              <CheckList items={s.audience} />
            </CardContent>
          </Card>
        }
      />
      <Section>
        <Heading title={s.offerTitle} intro={s.offerIntro} />
        <CheckList items={s.offers} cols={2} />
      </Section>
      {s.highlight && (
        <Section tone="soft">
          <Heading title={s.highlight.title} intro={s.highlight.intro} />
          <FeatureGrid items={s.highlight.items} />
        </Section>
      )}
      <Section tone={s.highlight ? "white" : "soft"}>
        <Heading title={s.stepsTitle} />
        <Steps items={s.steps} />
      </Section>
      <Section tone={s.highlight ? "soft" : "white"}>
        <Split title={s.scopeTitle} intro="We would rather be clear about our professional scope than promise too much.">
          <Notice title="Please note" items={s.scope} />
        </Split>
      </Section>
      <CtaBand title={s.ctaTitle} primary={s.cta} secondary={s.related} />
    </>
  );
}
