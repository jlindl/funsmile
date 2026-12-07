import { BlogIndexView } from "@/components/pages/BlogViews";
import { blogIndexMetadata } from "@/lib/page-meta";

export const metadata = blogIndexMetadata("uk");

export default function Page() {
  return <BlogIndexView market="uk" />;
}
