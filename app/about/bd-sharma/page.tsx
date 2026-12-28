import { FounderPage } from "@/components/Founders";
import { founders } from "@/lib/founders";
import { pageMeta } from "@/lib/site";

const founder = founders.sharma;

export const metadata = pageMeta(`Meet ${founder.name}`, founder.summary, founder.slug);

export default function Page() {
  return <FounderPage founder={founder} other={founders.priya} />;
}
