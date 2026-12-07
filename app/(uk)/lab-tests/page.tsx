import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("uk", "labTests");

export default function Page() {
  return <ShellPageView market="uk" pageKey="labTests" page={getContent("uk").pages.labTests!} />;
}
