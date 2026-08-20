import HeroSection from "@/components/HeroSection";
import WasteStatSection from "@/components/WasteStatSection";
import RecycledRevealSection from "@/components/RecycledRevealSection";
import TheProcessSection from "@/components/TheProcessSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ComparisonSection from "@/components/ComparisonSection";

import WaitlistSection from "@/components/WaitlistSection";
import SiteFooter from "@/components/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <HeroSection />
      {/* Storytelling slides */}
      <WasteStatSection />
      <RecycledRevealSection />
      <TheProcessSection />
      <WhyChooseSection />
      <ComparisonSection />
      <WaitlistSection />
      <SiteFooter />
    </>
  );
}
