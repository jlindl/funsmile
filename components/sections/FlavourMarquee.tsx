import Marquee from "@/components/ui/Marquee";
import Icon from "@/components/ui/Icon";
import { flavours } from "@/lib/products";

const extras = [
  { label: "1450ppm fluoride", icon: "shield" as const },
  { label: "Fluoride free with nano-hydroxyapatite", icon: "leaf" as const },
  { label: "Sugar free", icon: "drop" as const },
  { label: "SLS free", icon: "check" as const },
  { label: "Vegan", icon: "leaf" as const },
  { label: "No-mess pump", icon: "pump" as const },
];

export default function FlavourMarquee() {
  return (
    <section aria-label="Flavours and formulas" className="bg-mist pb-4 pt-2">
      <Marquee duration="45s">
        {flavours.map((f) => (
          <span
            key={f.slug}
            className="flex items-center gap-3 rounded-full py-2 pl-2 pr-6 font-display text-xl font-semibold text-white sm:text-3xl"
            style={{ background: f.colour }}
          >
            <span aria-hidden className="h-10 w-10 rounded-full bg-white/90 ring-4 ring-inset sm:h-12 sm:w-12" style={{ "--tw-ring-color": f.pop } as React.CSSProperties} />
            {f.name}
          </span>
        ))}
        {extras.map((x) => (
          <span key={x.label} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-display text-base font-semibold sm:px-5 sm:py-3 sm:text-lg text-ink-soft ring-1 ring-line">
            <Icon name={x.icon} className="h-5 w-5 text-berry" />
            {x.label}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
