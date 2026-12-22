import { notFound } from "next/navigation";
import FlavourPageView from "@/components/pages/FlavourPageView";
import { flavourMetadata } from "@/lib/page-meta";
import { flavourBases, getFlavour } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flavourBases.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props) {
  return flavourMetadata("us", (await params).slug);
}

export default async function Page({ params }: Props) {
  const flavour = getFlavour("us", (await params).slug);
  if (!flavour) notFound();
  return <FlavourPageView market="us" flavour={flavour} />;
}
