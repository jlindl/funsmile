type Props = { className?: string; tone?: "ink" | "light" };

/** The real logo files from the brand kit (public/brand). Never redraw, recolour or stretch them. */
export default function Logo({ className = "", tone = "ink" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing for the image optimiser to do
    <img src={tone === "light" ? "/brand/funsmile-logo-white.svg" : "/brand/funsmile-logo.svg"} alt="funsmile" width={4243} height={1160} className={`h-auto ${className}`} />
  );
}
