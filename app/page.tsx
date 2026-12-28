import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import BusinessCenter from "@mui/icons-material/BusinessCenterOutlined";
import Draw from "@mui/icons-material/DrawOutlined";
import Gesture from "@mui/icons-material/Gesture";
import HistoryEdu from "@mui/icons-material/HistoryEduOutlined";
import Person from "@mui/icons-material/PersonOutlined";
import School from "@mui/icons-material/SchoolOutlined";
import Faq from "@/components/Faq";
import { FounderCards } from "@/components/Founders";
import HourOfPower from "@/components/HourOfPower";
import MultiplierExplorer from "@/components/MultiplierExplorer";
import PillarModel from "@/components/PillarModel";
import { pillarIcons } from "@/components/pillarIcons";
import { Actions, CheckList, CtaBand, FeatureGrid, Heading, Section, Split, Steps } from "@/components/ui";
import { faqs } from "@/lib/faqs";
import { pillars } from "@/lib/pillars";

export const metadata = { alternates: { canonical: "/" }, openGraph: { images: ["/opengraph-image"] } };

export default function Home() {
  return (
    <>
      <Box component="section" sx={{ bgcolor: "primary.main", color: "common.white", py: { xs: 7, md: 11 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h1">Become the Rarest of the Rare</Typography>
              <Typography variant="subtitle1" component="p" sx={{ mt: 3, mb: 4, maxWidth: 540, opacity: 0.88 }}>
                One life. Four dimensions. One priority at a time. We help people, schools and organisations build balanced excellence through focused practice.
              </Typography>
              <Actions onDark primary={{ label: "Discover your priority", href: "/discover-your-priority" }} secondary={{ label: "Explore One Pillar at a Time", href: "/one-pillar-at-a-time" }} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <PillarModel />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Section>
        <Heading title="Four dimensions make a fulfilling life" intro="Success in one area is rarely enough. Our philosophy is about consciously developing all four, and none is more important than another." />
        <FeatureGrid cols={4} items={pillars.map((p) => { const Icon = pillarIcons[p.key]; return { title: p.name, text: p.summary, href: `/dimensions/${p.key}`, icon: <Icon fontSize="large" /> }; })} />
      </Section>

      <Section tone="soft">
        <Split title="You don't have to change everything at once" intro="Focus creates clarity. Clarity supports action. Consistent action builds change." action={{ label: "Read the philosophy", href: "/one-pillar-at-a-time" }}>
          <Typography variant="h3" gutterBottom>Your Strength Pillar</Typography>
          <Typography sx={{ mb: 4 }}>The dimension where you already feel satisfied, stable or strong. We begin here because transformation should not start only with what is missing.</Typography>
          <Typography variant="h3" gutterBottom>Your Growth Pillar</Typography>
          <Typography>The one dimension you want to strengthen next, because of a problem, a need, a desire or an aspiration. You choose it, and you can revisit it as life changes.</Typography>
        </Split>
      </Section>

      <Section>
        <Heading title="One change can influence the others" intro="The four dimensions are connected. Choose one to see where progress might ripple." />
        <MultiplierExplorer />
      </Section>

      <Section tone="navy">
        <Split title="Discover your life priority" intro="A short self-reflection that separates what is already strong from what you want next.">
          <CheckList onDark items={["Your Strength Pillar and one Growth Pillar", "A suggested first action", "An Hour of Power plan for your priority"]} />
          <Button href="/discover-your-priority" variant="contained" color="secondary" size="large" sx={{ mt: 3 }}>Start the reflection</Button>
        </Split>
      </Section>

      <Section>
        <Heading title="Practise with an Hour of Power" intro="One hour, one priority, three activities. Pick a dimension to see how the time is used." />
        <HourOfPower />
        <Button href="/hour-of-power" variant="outlined" sx={{ mt: 4 }}>Experience your Hour of Power</Button>
      </Section>

      <Section tone="soft">
        <Grid container spacing={{ xs: 6, md: 8 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h2" sx={{ mb: 3 }}>Environment, ecosystem, execution</Typography>
            {[["Environment", "Create surroundings that encourage positive behaviour."], ["Ecosystem", "Build supportive people, systems and resources."], ["Execution", "Convert knowledge and intentions into consistent action."]].map(([t, d]) => (
              <Box key={t} sx={{ py: 2, borderTop: 1, borderColor: "divider" }}>
                <Typography variant="h3">{t}</Typography>
                <Typography sx={{ color: "text.secondary" }}>{d}</Typography>
              </Box>
            ))}
            <Button href="/philosophy/eee-framework" variant="outlined" sx={{ mt: 2 }}>See the E.E.E. Framework</Button>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h2" sx={{ mb: 3 }}>Knowledge can guide you. Practice can change you.</Typography>
            <Typography sx={{ mb: 3 }}>Think it. Visualise it. Practise it. Become it. Direction matters, but meaningful change comes from purposeful action, repeated.</Typography>
            <Button href="/philosophy/practice-principle" variant="outlined">Read the Practice Principle</Button>
          </Grid>
        </Grid>
      </Section>

      <Section>
        <Heading title="Who we work with" />
        <FeatureGrid items={[
          { title: "Individuals", text: "One-to-one consultations, coaching and planning built around a single active priority.", href: "/personal-transformation", icon: <Person fontSize="large" /> },
          { title: "Schools and child development", text: "Helping schools support every child's development, together with management, teachers and parents.", href: "/schools", icon: <School fontSize="large" /> },
          { title: "Corporate HR and employees", text: "Customised workshops for engagement, communication, leadership and personal effectiveness.", href: "/corporate", icon: <BusinessCenter fontSize="large" /> },
        ]} />
      </Section>

      <Section tone="soft">
        <Heading title="Handwriting and signature practice" intro="Optional, reflective ways to build self-awareness. They are not scientific, clinical or HR assessments." />
        <FeatureGrid items={[
          { title: "Graphology", text: "Explore handwriting as an individual mode of expression.", href: "/graphology", icon: <HistoryEdu fontSize="large" /> },
          { title: "Graphotherapy-based practice", text: "Structured writing exercises for comfort and consistency.", href: "/graphotherapy", icon: <Draw fontSize="large" /> },
          { title: "Signature Astrology", text: "Astrology-based reflection and signature design consultation.", href: "/signature-astrology", icon: <Gesture fontSize="large" /> },
        ]} />
      </Section>

      <Section>
        <Heading title="Two co-founders. Complementary expertise. One shared mission." />
        <FounderCards />
      </Section>

      <Section tone="soft">
        <Heading title="Community, stories and learning" />
        <FeatureGrid items={[
          { title: "Community and social impact", text: "Take part in awareness activities that give something back.", href: "/community" },
          { title: "Testimonials", text: "How we collect and share participants' experiences.", href: "/testimonials" },
          { title: "Video gallery", text: "Talks, sessions and practice guides, as they are released.", href: "/videos" },
        ]} />
      </Section>

      <Section>
        <Split title="Questions people ask" action={{ label: "See all FAQs", href: "/faqs" }}>
          <Faq items={faqs.slice(0, 5)} />
        </Split>
      </Section>

      <Section tone="soft">
        <Heading title="From strength to next priority" />
        <Steps cols={3} items={[
          { title: "Recognise and choose", text: "Name what is already strong, then select one Growth Pillar." },
          { title: "Focus and practise", text: "Create the right environment and act consistently." },
          { title: "Review and realign", text: "Look at all four dimensions, then choose what comes next." },
        ]} />
      </Section>

      <CtaBand title="Start with one meaningful change" text="The Rarest of the Rare is not a destination. It is a practice." primary={{ label: "Book a consultation", href: "/contact/consultation" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
