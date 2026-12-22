import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("us", "labTests");

export default function Page() {
  return <ShellPageView market="us" pageKey="labTests" page={getContent("us").pages.labTests!} />;
}
