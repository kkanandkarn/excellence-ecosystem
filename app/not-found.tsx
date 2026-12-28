import { PageHero } from "@/components/ui";

export default function NotFound() {
  return <PageHero title="Page not found" intro="This page may have moved, or the address may be mistyped." primary={{ label: "Go to the homepage", href: "/" }} secondary={{ label: "Contact us", href: "/contact" }} />;
}
