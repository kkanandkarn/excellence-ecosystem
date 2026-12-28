import ServicePage from "@/components/ServicePage";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/site";

const service = services.signatureConsultation;

export const metadata = pageMeta(service.title, service.description, service.path);

export default function Page() {
  return <ServicePage service={service} />;
}
