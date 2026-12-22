import { BlogIndexView } from "@/components/pages/BlogViews";
import { blogIndexMetadata } from "@/lib/page-meta";

export const metadata = blogIndexMetadata("us");

export default function Page() {
  return <BlogIndexView market="us" />;
}
