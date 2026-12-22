import ShellPageView from "@/components/pages/ShellPageView";
import { getContent } from "@/lib/content";
import { shellMetadata } from "@/lib/page-meta";

export const metadata = shellMetadata("uk", "nonMint");

export default function Page() {
  return <ShellPageView market="uk" pageKey="nonMint" page={getContent("uk").pages.nonMint!} />;
}
