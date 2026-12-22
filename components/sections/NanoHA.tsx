import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Icon from "@/components/ui/Icon";
import { getContent } from "@/lib/content";
import { pagePath } from "@/lib/routes";

/** UK homepage: what the fluoride free version is made with. Facts only, no benefit claims. */
export default function NanoHA() {
  const c = getContent("uk");
  const hub = c.pages.hub!;
  const version = c.versions["fluoride-free"]!;
  return (
    <section id="nano-ha" aria-labelledby="nano-title" className="scroll-mt-28 pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-3 sm:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-leaf-soft px-5 py-8 sm:rounded-[3rem] sm:p-12 lg:grid-cols-2 lg:gap-12 lg:p-16">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our fluoride free version"
              title={
                <span id="nano-title">
                  Meet <Highlight className="text-leaf" curve="text-sky">nano‑HA</Highlight>.
                </span>
              }
              sub={hub.sections[0].body?.[0]}
            />
            <p className="mt-6">
              <Link href={pagePath("uk", "hub")} className="font-display text-lg font-semibold text-leaf underline underline-offset-4">
                {c.home.insideCta}
              </Link>
            </p>
          </Reveal>
          <ul className="space-y-4">
            {version.points.map((p, i) => (
              <Reveal key={p} delay={0.1 + i * 0.06}>
                <li className="flex items-center gap-4 rounded-[1.5rem] bg-white p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-leaf text-white">
                    <Icon name="check" className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xl font-semibold">{p}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
