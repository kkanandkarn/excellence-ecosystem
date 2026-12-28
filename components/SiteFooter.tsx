import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Fab from "@mui/material/Fab";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import WhatsApp from "@mui/icons-material/WhatsApp";
import { legalLinks, navGroups, type NavLink } from "@/lib/nav";
import { site } from "@/lib/site";
import Logo from "./Logo";

const enquiryLinks: NavLink[] = [
  { label: "Contact us", href: "/contact" },
  { label: "Book a consultation", href: "/contact/consultation" },
  { label: "School collaboration", href: "/contact/school" },
  { label: "Parent enquiry", href: "/contact/parent" },
  { label: "Corporate enquiry", href: "/contact/corporate" },
];

export default function SiteFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: "primary.dark", color: "common.white", pt: 8, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 12 }}>
            <Logo />
            <Typography variant="body2" sx={{ mt: 2, maxWidth: 420, opacity: 0.8 }}>
              {site.tagline}
            </Typography>
          </Grid>
          {[...navGroups, { label: "Get in touch", links: enquiryLinks }].map((g) => (
            <Grid key={g.label} size={{ xs: 6, md: 3 }}>
              <Typography component="h2" sx={{ color: "secondary.light", fontWeight: 600, mb: 1.5 }}>
                {g.label}
              </Typography>
              <Stack component="ul" spacing={1} sx={{ listStyle: "none", m: 0, p: 0 }}>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} color="inherit" underline="hover" variant="body2">
                      {l.label}
                    </Link>
                  </li>
                ))}
                {g.label === "Get in touch" && site.email && (
                  <li><Link href={`mailto:${site.email}`} color="inherit" variant="body2">{site.email}</Link></li>
                )}
                {g.label === "Get in touch" && site.phone && (
                  <li><Link href={`tel:${site.phone}`} color="inherit" variant="body2">{site.phone}</Link></li>
                )}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Divider sx={{ my: 4, borderColor: "primary.light" }} />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ justifyContent: "space-between" }}>
          <Typography variant="body2">© {site.company}</Typography>
          <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap" }}>
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} color="inherit" underline="hover" variant="body2">
                {l.label}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
      {site.whatsapp && (
        <Fab color="secondary" href={`https://wa.me/${site.whatsapp}`} aria-label="Chat on WhatsApp" sx={{ position: "fixed", right: 20, bottom: 20 }}>
          <WhatsApp />
        </Fab>
      )}
    </Box>
  );
}
