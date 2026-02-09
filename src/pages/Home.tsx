import { HeroSection } from '@/sections/HeroSection';
import { FocusAreasSection } from '@/sections/FocusAreasSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { NewsSection } from '@/sections/NewsSection';
import { CTABannerSection } from '@/sections/CTABannerSection';

export function Home() {
  return (
    <main>
      <HeroSection />
      <FocusAreasSection />
      <ServicesSection />
      <NewsSection />
      <CTABannerSection />
    </main>
  );
}
