import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { legalLinks, navGroups } from "@/lib/nav";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navGroups.flatMap((g) => g.links.map((l) => l.href)),
    ...["", "/consultation", "/school", "/parent", "/corporate"].map((p) => `/contact${p}`),
    ...articles.map((a) => `/resources/${a.slug}`),
    ...legalLinks.map((l) => l.href),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).href }));
}
