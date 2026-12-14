import { IndustrialZonesSection } from "@/components/IndustrialZonesSection";
import { MethodsGrid } from "@/components/MethodsGrid";
import { ThreePillarsSection } from "@/components/ThreePillarsSection";
import { UnifiedSearchHero } from "@/components/UnifiedSearchHero";

export default function HomePage() {
  return (
    <>
      <UnifiedSearchHero />
      <MethodsGrid />
      <IndustrialZonesSection />
      <ThreePillarsSection />
    </>
  );
}
