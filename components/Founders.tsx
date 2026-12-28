import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { founders, type Founder } from "@/lib/founders";
import { CheckList, CtaBand, PageHero, Section, Split } from "./ui";

/** Initials stand in until approved original photographs are supplied. */
function Portrait({ founder, size }: { founder: Founder; size: number }) {
  return (
    <Avatar aria-hidden sx={{ width: size, height: size, fontSize: size / 3, fontWeight: 600, bgcolor: "secondary.main", color: "primary.main" }}>
      {founder.initials}
    </Avatar>
  );
}

export function FounderCards() {
  return (
    <Grid container spacing={3}>
      {Object.values(founders).map((f) => (
        <Grid key={f.slug} size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Portrait founder={f} size={88} />
              <Typography variant="h3" sx={{ mt: 2.5 }}>{f.name}</Typography>
              <Typography variant="body2" sx={{ color: "secondary.dark", fontWeight: 600 }}>{f.role}</Typography>
              <Typography sx={{ my: 2, color: "text.secondary" }}>{f.summary}</Typography>
              <Button href={f.slug} variant="outlined">Meet {f.name}</Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export function FounderPage({ founder: f, other }: { founder: Founder; other: Founder }) {
  return (
    <>
      <PageHero title={f.name} intro={f.summary} crumbs={[{ label: "About us", href: "/about" }]} primary={{ label: "Book a consultation", href: "/contact/consultation" }} aside={<Portrait founder={f} size={240} />} />
      <Section>
        <Split title="Areas of work" intro={f.role}>
          <CheckList items={f.focus} cols={2} />
        </Split>
      </Section>
      <Section tone="soft">
        <Split title="Experience">
          <CheckList items={f.experience} />
        </Split>
      </Section>
      <CtaBand title="We don't promise perfection. We partner in your journey towards balanced excellence." primary={{ label: `Meet ${other.name}`, href: other.slug }} secondary={{ label: "About Excellence Ecosystem", href: "/about" }} />
    </>
  );
}
