import type { Faq } from "@/lib/content";

/** Questions as native <details>, so every answer is in the HTML and works with JavaScript off. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-[1.75rem] bg-mist px-6 transition-colors open:bg-white open:shadow-[0_0_0_2px_var(--color-candy-soft),0_16px_40px_-24px_rgba(30,27,75,0.3)] [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold sm:py-5 sm:text-xl">
            {f.q}
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-2xl text-candy transition duration-300 group-open:rotate-45 group-open:bg-candy group-open:text-white">
              +
            </span>
          </summary>
          <p className="pb-6 text-ink-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
