import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForward from "@mui/icons-material/ArrowForward";
import Check from "@mui/icons-material/Check";
import type { ReactNode } from "react";

export type Action = { label: string; href: string };
export type Feature = { title: string; text: string; icon?: ReactNode; href?: string };
export type Step = { title: string; text: string };

type Tone = "white" | "soft" | "navy";
const tones: Record<Tone, object> = {
  white: { bgcolor: "background.default" },
  soft: { bgcolor: "grey.100" },
  navy: { bgcolor: "primary.main", color: "common.white" },
};

export function Section({ tone = "white", id, children }: { tone?: Tone; id?: string; children: ReactNode }) {
  return (
    <Box component="section" id={id} sx={{ ...tones[tone], py: { xs: 7, md: 11 } }}>
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
}

export function Heading({ title, intro, center }: { title: string; intro?: ReactNode; center?: boolean }) {
  return (
    <Box sx={{ maxWidth: 720, mb: { xs: 4, md: 5 }, ...(center && { mx: "auto", textAlign: "center" }) }}>
      <Typography variant="h2">{title}</Typography>
      {intro && (
        <Typography variant="subtitle1" component="p" sx={{ mt: 2, opacity: 0.82 }}>
          {intro}
        </Typography>
      )}
    </Box>
  );
}

export function Actions({ primary, secondary, onDark }: { primary: Action; secondary?: Action; onDark?: boolean }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: { xs: "stretch", sm: "center" } }}>
      <Button href={primary.href} variant="contained" color={onDark ? "secondary" : "primary"} size="large">
        {primary.label}
      </Button>
      {secondary && (
        <Button href={secondary.href} variant="outlined" color="inherit" size="large">
          {secondary.label}
        </Button>
      )}
    </Stack>
  );
}

export function PageHero({
  title,
  intro,
  crumbs = [],
  primary,
  secondary,
  aside,
}: {
  title: string;
  intro: string;
  crumbs?: Action[];
  primary?: Action;
  secondary?: Action;
  aside?: ReactNode;
}) {
  return (
    <Box component="section" sx={{ ...tones.navy, pt: { xs: 3, md: 4 }, pb: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Breadcrumbs aria-label="Breadcrumb" sx={{ color: "secondary.light", mb: { xs: 4, md: 6 } }}>
          {[{ label: "Home", href: "/" }, ...crumbs].map((c) => (
            <Link key={c.href} href={c.href} color="inherit" underline="hover" variant="body2">
              {c.label}
            </Link>
          ))}
          <Typography variant="body2" aria-current="page" sx={{ color: "common.white" }}>
            {title}
          </Typography>
        </Breadcrumbs>
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: aside ? 6 : 9 }}>
            <Typography variant="h1">{title}</Typography>
            <Typography variant="subtitle1" component="p" sx={{ mt: 3, maxWidth: 640, opacity: 0.88 }}>
              {intro}
            </Typography>
            {primary && (
              <Box sx={{ mt: 4 }}>
                <Actions primary={primary} secondary={secondary} onDark />
              </Box>
            )}
          </Grid>
          {aside && <Grid size={{ xs: 12, md: 6 }}>{aside}</Grid>}
        </Grid>
      </Container>
    </Box>
  );
}

/** Service cards. Linked items become fully clickable. */
export function FeatureGrid({ items, cols = 3 }: { items: Feature[]; cols?: 2 | 3 | 4 }) {
  return (
    <Grid container spacing={3}>
      {items.map((f) => {
        const body = (
          <CardContent sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
            {f.icon && <Box sx={{ color: "secondary.dark", mb: 2, display: "flex" }}>{f.icon}</Box>}
            <Typography variant="h3" gutterBottom>
              {f.title}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {f.text}
            </Typography>
            {f.href && <ArrowForward aria-hidden sx={{ mt: "auto", pt: 2, boxSizing: "content-box", color: "secondary.dark" }} />}
          </CardContent>
        );
        return (
          <Grid key={f.title} size={{ xs: 12, sm: 6, md: 12 / cols }}>
            <Card sx={{ height: "100%" }}>
              {f.href ? (
                <CardActionArea href={f.href} sx={{ height: "100%" }}>
                  {body}
                </CardActionArea>
              ) : (
                body
              )}
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

export function CheckList({ items, cols = 1, onDark }: { items: string[]; cols?: 1 | 2 | 3; onDark?: boolean }) {
  return (
    <List
      disablePadding
      sx={{ display: "grid", columnGap: 4, gridTemplateColumns: { xs: "1fr", sm: cols > 1 ? "1fr 1fr" : "1fr", md: `repeat(${cols}, 1fr)` } }}
    >
      {items.map((item) => (
        <ListItem key={item} disableGutters sx={{ alignItems: "flex-start", py: 0.75 }}>
          <ListItemIcon sx={{ minWidth: 34, mt: 0.75, color: onDark ? "secondary.main" : "secondary.dark" }}>
            <Check fontSize="small" />
          </ListItemIcon>
          <ListItemText primary={item} />
        </ListItem>
      ))}
    </List>
  );
}

/** Ordered process. Numbers are shown because the order matters. */
export function Steps({ items, cols = 4 }: { items: Step[]; cols?: 3 | 4 | 5 }) {
  return (
    <Box
      component="ol"
      sx={{
        listStyle: "none", m: 0, p: 0, display: "grid", columnGap: 4, rowGap: 4,
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: `repeat(${cols}, 1fr)` },
      }}
    >
      {items.map((s, i) => (
        <Box component="li" key={s.title} sx={{ borderTop: 2, borderColor: "secondary.main", pt: 2 }}>
          <Typography variant="h3">
            {i + 1}. {s.title}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, opacity: 0.82 }}>
            {s.text}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

/** Heading on one side, content on the other. */
export function Split({ title, intro, children, action }: { title: string; intro?: ReactNode; children: ReactNode; action?: Action }) {
  return (
    <Grid container spacing={{ xs: 4, md: 8 }}>
      <Grid size={{ xs: 12, md: 5 }}>
        <Typography variant="h2">{title}</Typography>
        {intro && (
          <Typography component="div" sx={{ mt: 2, opacity: 0.82 }}>
            {intro}
          </Typography>
        )}
        {action && (
          <Button href={action.href} variant="outlined" color="inherit" sx={{ mt: 3 }}>
            {action.label}
          </Button>
        )}
      </Grid>
      <Grid size={{ xs: 12, md: 7 }}>{children}</Grid>
    </Grid>
  );
}

export function Notice({ title, items, text }: { title: string; items?: string[]; text?: string }) {
  return (
    <Alert severity="info" variant="outlined" sx={{ p: { xs: 2, md: 3 }, color: "text.primary", bgcolor: "background.paper", borderColor: "divider", "& .MuiAlert-icon": { color: "secondary.dark" } }}>
      <AlertTitle sx={{ fontWeight: 600, fontSize: "1.125rem" }}>{title}</AlertTitle>
      {text && <Typography variant="body2">{text}</Typography>}
      {items && (
        <Box component="ul" sx={{ m: 0, pl: 2.5, "& li": { mt: 0.75 } }}>
          {items.map((i) => (
            <Typography component="li" variant="body2" key={i}>
              {i}
            </Typography>
          ))}
        </Box>
      )}
    </Alert>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: string; text?: string; primary: Action; secondary?: Action }) {
  return (
    <Section tone="navy">
      <Heading title={title} intro={text} />
      <Actions primary={primary} secondary={secondary} onDark />
    </Section>
  );
}

/** Long-form text pages: articles and policies. */
export function Prose({ sections }: { sections: { title: string; body: (string | string[])[] }[] }) {
  return (
    <Section>
      <Box sx={{ maxWidth: 720 }}>
        {sections.map((s) => (
          <Box key={s.title} sx={{ "& + &": { mt: 5 } }}>
            <Typography variant="h2" sx={{ fontSize: "1.625rem", mb: 1.5 }}>
              {s.title}
            </Typography>
            {s.body.map((b, i) =>
              Array.isArray(b) ? (
                <CheckList key={i} items={b} />
              ) : (
                <Typography key={i} sx={{ mb: 2 }}>
                  {b}
                </Typography>
              ),
            )}
          </Box>
        ))}
      </Box>
    </Section>
  );
}
