import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("uk", "fluoride");

export default function Page() {
  return <ShellPageView market="uk" pageKey="fluoride" page={getContent("uk").pages.fluoride!} />;
}
