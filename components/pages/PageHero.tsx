import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";

/** Top of every inner page: breadcrumb, eyebrow, the page's single H1 and an intro line. */
export default function PageHero({ crumbs, eyebrow, h1, intro, children }: { crumbs: Crumb[]; eyebrow: string; h1: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-gradient-to-b from-mist to-white">
      <div className="mx-auto max-w-4xl px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <p className="mt-6 inline-flex rounded-full bg-candy-soft px-4 py-1.5 font-display text-sm font-semibold text-candy-deep">{eyebrow}</p>
        <h1 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl">{h1}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-ink-muted sm:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
