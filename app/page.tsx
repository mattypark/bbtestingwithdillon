import HeroSection from "@/components/HeroSection";
import TextRevealSection from "@/components/TextRevealSection";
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
      <TextRevealSection
        id="slide-solution"
        text="So what did we do?"
        className="flex w-full items-center justify-center bg-white py-24 pb-32 md:py-32 md:pb-40"
      />
      <RecycledRevealSection />
      <TheProcessSection />
      <WhyChooseSection />
      <ComparisonSection />
      <WaitlistSection />
      <SiteFooter />
    </>
  );
}
