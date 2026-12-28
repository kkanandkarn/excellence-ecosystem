import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import AppTheme from "@/components/theme";
import { site } from "@/lib/site";

const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Become the Rarest of the Rare`, template: `%s | ${site.name}` },
  description: site.description,
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.company,
  description: site.description,
  slogan: site.tagline,
  url: site.url,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }} />
        <AppRouterCacheProvider>
          <AppTheme>
            <Button href="#main" variant="contained" sx={{ position: "fixed", top: 8, left: 8, zIndex: "tooltip", transform: "translateY(-200%)", "&:focus": { transform: "none" } }}>
              Skip to content
            </Button>
            <SiteHeader />
            <Box component="main" id="main">{children}</Box>
            <SiteFooter />
          </AppTheme>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
