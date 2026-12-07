import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqList from "@/components/FaqList";
import { getContent } from "@/lib/content";
import { pagePath } from "@/lib/routes";

/** UK homepage FAQ. Questions come from content/uk; the full list is on /faq. */
export default function Faq() {
  const c = getContent("uk");
  return (
    <section id="faq" className="scroll-mt-28 py-16 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.h1} />
        </Reveal>
        <div className="mt-10 sm:mt-12">
          <FaqList faqs={c.home.faqs} />
        </div>
        <p className="mt-8 text-center">
          <Link href={pagePath("uk", "faq")} className="font-display text-lg font-semibold text-berry underline underline-offset-4">
            {c.home.faqCta}
          </Link>
        </p>
      </div>
    </section>
  );
}
