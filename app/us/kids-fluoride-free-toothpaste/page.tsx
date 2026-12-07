import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("us", "kids");

export default function Page() {
  return <ShellPageView market="us" pageKey="kids" page={getContent("us").pages.kids!} />;
}
