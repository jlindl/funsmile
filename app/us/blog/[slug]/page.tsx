import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/pages/BlogViews";
import { getPost, getPosts } from "@/lib/blog";
import { blogPostMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts("us").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata("us", (await params).slug);
}

export default async function Page({ params }: Props) {
  const post = getPost("us", (await params).slug);
  if (!post) notFound();
  return <BlogPostView market="us" post={post} />;
}
