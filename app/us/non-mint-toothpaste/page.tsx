import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("us", "nonMint");

export default function Page() {
  return <ShellPageView market="us" pageKey="nonMint" page={getContent("us").pages.nonMint!} />;
}
