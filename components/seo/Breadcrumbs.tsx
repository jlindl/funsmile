import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. The last item is the current page. */
export default function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm font-semibold text-ink-muted ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-2">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={it.path} className="flex items-center gap-x-2">
                {last ? (
                  <span aria-current="page" className="text-ink">{it.name}</span>
                ) : (
                  <>
                    <Link href={it.path} className="hover:text-ink">{it.name}</Link>
                    <span aria-hidden>/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}
