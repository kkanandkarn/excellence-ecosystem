import type { Metadata } from "next";

/**
 * Business details. Contact values are intentionally empty until the company
 * confirms them: any channel left blank is hidden across the website.
 */
export const site = {
  name: "Excellence Ecosystem",
  company: "Excellence Ecosystem Pvt. Ltd.",
  tagline: "Build Excellence. Practise Greatness. Become the Rarest of the Rare.",
  description:
    "Human development, coaching and organisational development for individuals, schools and companies. One life, four dimensions, one priority at a time.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  /** Digits only, with country code, e.g. 91XXXXXXXXXX */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: ["/opengraph-image"],
    },
  };
}
