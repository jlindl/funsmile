import FaqPageView from "@/components/pages/FaqPageView";
import { faqMetadata } from "@/lib/page-meta";

export const metadata = faqMetadata("uk");

export default function Page() {
  return <FaqPageView market="uk" />;
}
