import WaitlistPageView from "@/components/pages/WaitlistPageView";
import { waitlistMetadata } from "@/lib/page-meta";

export const metadata = waitlistMetadata("uk");

export default function Page() {
  return <WaitlistPageView market="uk" />;
}
