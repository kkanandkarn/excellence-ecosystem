import { PageHero, Prose } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms and conditions", "Terms for using the Excellence Ecosystem website.", "/terms");

export default function Page() {
  return (
    <>
      <PageHero title="Terms and conditions" intro="Please read these terms before using this website." />
      <Prose sections={[
        { title: "Using this website", body: ["This website is provided by Excellence Ecosystem Pvt. Ltd. for general information about our philosophy and services. Please use it lawfully and respectfully."] },
        { title: "Enquiries and services", body: ["Sending an enquiry does not create a booking or contract. The scope, format, fees and terms of any service are agreed separately before it begins."] },
        { title: "Content", body: ["The text, visuals and brand elements on this website belong to Excellence Ecosystem or are used with permission. Please ask before reproducing them."] },
        { title: "Results", body: ["Personal development depends on individual circumstances and practice. We do not guarantee particular outcomes. Please also read our disclaimer."] },
      ]} />
    </>
  );
}
