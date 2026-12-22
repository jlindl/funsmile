import LeanHome from "@/components/pages/LeanHome";
import { homeMetadata } from "@/lib/page-meta";

export const metadata = homeMetadata("us");

export default function Page() {
  return <LeanHome market="us" />;
}
