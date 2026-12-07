import Hero from "@/components/sections/Hero";
import FlavourMarquee from "@/components/sections/FlavourMarquee";
import Range from "@/components/sections/Range";
import Stats from "@/components/sections/Stats";
import FlavourPicker from "@/components/sections/FlavourPicker";
import Formulas from "@/components/sections/Formulas";
import NanoHA from "@/components/sections/NanoHA";
import Pump from "@/components/sections/Pump";
import Faq from "@/components/sections/Faq";
import WaitlistSection from "@/components/WaitlistSection";
import JsonLd from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { homeMetadata } from "@/lib/page-meta";
import { faqLd } from "@/lib/seo";

// Metadata, hreflang and structured data for this page live in lib/ and content/uk/.
// The sections below are presentation only, so the hero can be rebuilt without touching SEO.
export const metadata = homeMetadata("uk");

export default function Home() {
  const home = getContent("uk").home;
  return (
    <>
      <Hero copy={home} />
      <FlavourMarquee />
      <Range />
      <Stats />
      <div className="py-12 sm:py-24 lg:py-32">
        <FlavourPicker />
      </div>
      <Formulas />
      <NanoHA />
      <Pump />
      <Faq />
      <WaitlistSection market="uk" />
      <JsonLd data={faqLd(home.faqs)} />
    </>
  );
}
