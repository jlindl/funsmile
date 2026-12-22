import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/pages/PageHero";
import WaitlistSection from "@/components/WaitlistSection";
import type { Post } from "@/lib/blog";
import { getPosts } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { markets, type MarketId } from "@/lib/markets";
import { blogPostPath, pagePath } from "@/lib/routes";
import { articleLd } from "@/lib/seo";

const fmt = (market: MarketId, date: string) =>
  new Intl.DateTimeFormat(markets[market].lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export function BlogIndexView({ market }: { market: MarketId }) {
  const c = getContent(market);
  const posts = getPosts(market);
  return (
    <>
      <PageHero
        crumbs={[
          { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
          { name: c.blog.eyebrow, path: pagePath(market, "blog") },
        ]}
        eyebrow={c.blog.eyebrow}
        h1={c.blog.h1}
        intro={c.blog.intro}
      />
      <div className="mx-auto max-w-4xl px-5 pb-16 sm:px-8">
        {posts.length === 0 ? (
          <p className="rounded-[2rem] bg-mist p-8 text-lg text-ink-muted">{c.blog.empty}</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((p) => (
              <li key={p.slug} className="rounded-[2rem] p-6 ring-1 ring-line sm:p-8">
                <p className="text-sm font-semibold text-ink-muted">
                  <time dateTime={p.date}>{fmt(market, p.date)}</time>
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                  <Link href={blogPostPath(market, p.slug)} className="hover:text-berry">{p.title}</Link>
                </h2>
                <p className="mt-3 text-lg text-ink-muted">{p.description}</p>
                <Link href={blogPostPath(market, p.slug)} aria-label={`${c.blog.readMore}: ${p.title}`} className="mt-4 inline-flex font-display font-semibold text-berry underline underline-offset-4">
                  {c.blog.readMore}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <WaitlistSection market={market} />
    </>
  );
}

/** Element styles for MDX posts. Posts are plain markdown: headings, paragraphs, lists, links, tables. */
const mdx = {
  h2: (p: React.ComponentProps<"h2">) => <h2 className="mt-12 font-display text-3xl font-semibold tracking-tight" {...p} />,
  h3: (p: React.ComponentProps<"h3">) => <h3 className="mt-8 font-display text-2xl font-semibold" {...p} />,
  p: (p: React.ComponentProps<"p">) => <p className="mt-5 text-lg leading-relaxed text-ink-soft" {...p} />,
  ul: (p: React.ComponentProps<"ul">) => <ul className="mt-5 list-disc space-y-2 pl-6 text-lg text-ink-soft" {...p} />,
  ol: (p: React.ComponentProps<"ol">) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg text-ink-soft" {...p} />,
  a: ({ href = "", ...p }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? <Link href={href} className="font-semibold text-berry underline underline-offset-4" {...p} /> : <a href={href} rel="noopener" className="font-semibold text-berry underline underline-offset-4" {...p} />,
  table: (p: React.ComponentProps<"table">) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-base [&_td]:border-t [&_td]:border-line [&_td]:py-2 [&_td]:pr-4 [&_th]:py-2 [&_th]:pr-4 [&_th]:font-display" {...p} />
    </div>
  ),
};

export function BlogPostView({ market, post }: { market: MarketId; post: Post }) {
  const c = getContent(market);
  const path = blogPostPath(market, post.slug);
  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <Breadcrumbs
          items={[
            { name: c.ui.breadcrumbHome, path: pagePath(market, "home") },
            { name: c.blog.eyebrow, path: pagePath(market, "blog") },
            { name: post.title, path },
          ]}
        />
        <h1 className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm font-semibold text-ink-muted">
          {c.blog.published} <time dateTime={post.date}>{fmt(market, post.date)}</time>
          {post.updated && post.updated !== post.date && (
            <>
              {" · "}
              {c.blog.updated} <time dateTime={post.updated}>{fmt(market, post.updated)}</time>
            </>
          )}
        </p>
        <p className="mt-6 text-xl text-ink-muted">{post.description}</p>
        <MDXRemote source={post.body} components={mdx} />
        <p className="mt-12">
          <Link href={pagePath(market, "blog")} className="font-display font-semibold text-berry underline underline-offset-4">{c.blog.backToBlog}</Link>
        </p>
      </article>
      <JsonLd data={articleLd({ market, path, title: post.title, description: post.description, date: post.date, updated: post.updated })} />
      <WaitlistSection market={market} />
    </>
  );
}
