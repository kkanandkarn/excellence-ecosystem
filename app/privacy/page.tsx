import { PageHero, Prose } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy policy", "How Excellence Ecosystem handles personal information, including children's and employees' information.", "/privacy");

export default function Page() {
  return (
    <>
      <PageHero title="Privacy policy" intro="How we handle the information you choose to share with us." />
      <Prose sections={[
        { title: "Information on this website", body: ["The priority reflection and enquiry forms run in your browser. This website does not store your answers. When you choose to send a message by WhatsApp or email, it is handled by that service and received by us."] },
        { title: "How we use what you send", body: ["We use your details to respond to your enquiry, arrange a session you request and keep appropriate records of our work with you. We ask for your consent before contacting you about anything else."] },
        { title: "Children's information", body: ["We ask parents and schools not to include children's names, health details, reports or handwriting samples in an enquiry.", ["School approval and parent or guardian consent come before participation.", "Handwriting samples are protected and never published without permission."]] },
        { title: "Employees' information", body: ["Participation in handwriting or signature activities is voluntary. Individual interpretations are not shared with HR or managers without the employee's explicit permission."] },
        { title: "Your choices", body: ["You can ask to see, correct or delete the information we hold about you, or withdraw your consent, through our contact page."] },
      ]} />
    </>
  );
}
