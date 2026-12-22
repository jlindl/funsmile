import Image from "next/image";
import type { FlavourBase } from "@/lib/products";
import type { Version } from "@/lib/markets";

type Props = {
  flavour: FlavourBase & { name: string };
  version: Version;
  /** Empty string marks the pack as decorative. */
  alt: string;
  className?: string;
  priority?: boolean;
};

/**
 * A pack render when approved artwork exists for this flavour and version (lib/products.ts),
 * otherwise a plain placeholder pump in the flavour's colours. The placeholder carries no
 * claims and no version wording, so it is safe in every market.
 */
export default function PackArt({ flavour, version, alt, className = "", priority }: Props) {
  const src = flavour.art[version];
  if (src) {
    return <Image src={src} alt={alt} width={320} height={1500} priority={priority} className={className} />;
  }
  const id = `pack-${flavour.slug}`;
  return (
    <svg
      viewBox="0 0 320 1500"
      className={className}
      style={{ aspectRatio: "320 / 1500", fontFamily: "var(--font-fredoka), system-ui, sans-serif" }}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <defs>
        <clipPath id={id}>
          <rect x="20" y="290" width="280" height="1200" rx="70" />
        </clipPath>
      </defs>
      <rect x="44" y="6" width="232" height="300" rx="44" fill="#fff" fillOpacity="0.45" stroke={flavour.colour} strokeOpacity="0.35" strokeWidth="4" />
      <rect x="92" y="70" width="136" height="110" rx="26" fill={flavour.colour} />
      <rect x="66" y="176" width="188" height="130" rx="24" fill={flavour.deep} />
      <rect x="20" y="290" width="280" height="1200" rx="70" fill={flavour.colour} />
      <g clipPath={`url(#${id})`}>
        <path d="M-20 900 C 80 780 240 1040 340 900 L 340 1500 L -20 1500 Z" fill={flavour.pop} fillOpacity="0.9" />
        <path d="M-20 980 C 90 860 230 1120 340 980" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="18" strokeLinecap="round" />
      </g>
      <text transform="translate(196 860) rotate(-90)" fontSize="150" fontWeight="600" fill="#fff">funsmile</text>
      <text transform="translate(262 860) rotate(-90)" fontSize="54" fontWeight="500" fill="#fff">{flavour.name.toLowerCase()}</text>
      <text x="160" y="1440" textAnchor="middle" fontSize="40" fontWeight="500" fill="#fff">60g | 2.1 oz</text>
    </svg>
  );
}
