import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/pages/BlogViews";
import { getPost, getPosts } from "@/lib/blog";
import { blogPostMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts("uk").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata("uk", (await params).slug);
}

export default async function Page({ params }: Props) {
  const post = getPost("uk", (await params).slug);
  if (!post) notFound();
  return <BlogPostView market="uk" post={post} />;
}
