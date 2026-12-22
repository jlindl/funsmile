import FaqPageView from "@/components/pages/FaqPageView";
import { faqMetadata } from "@/lib/page-meta";

export const metadata = faqMetadata("us");

export default function Page() {
  return <FaqPageView market="us" />;
}
