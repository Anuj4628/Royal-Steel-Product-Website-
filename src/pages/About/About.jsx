import { useEffect } from 'react';
import AboutHeroSection from '../../components/sections/about/AboutHeroSection';
import AboutCompanySection from '../../components/sections/about/AboutCompanySection';
import AboutPipesSection from '../../components/sections/about/AboutPipesSection';
import AboutFlangesSection from '../../components/sections/about/AboutFlangesSection';
import AboutFastenersSection from '../../components/sections/about/AboutFastenersSection';
import AboutSheetsSection from '../../components/sections/about/AboutSheetsSection';
import AboutProductExpertiseSection from '../../components/sections/about/AboutProductExpertiseSection';
import AboutOperationsSection from '../../components/sections/about/AboutOperationsSection';
import CTASection from '../../components/sections/CTASection';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

/**
 * Royal Steel About Us Page
 * Eight distinct industrial company-profile sections followed by the homepage CTASection.
 */
export default function About() {
  useEffect(() => {
    const { ScrollTrigger } = getGsapWithScrollTrigger();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <main id="about" className="w-full">
      <AboutHeroSection />
      <AboutCompanySection />
      <AboutPipesSection />
      <AboutFlangesSection />
      <AboutFastenersSection />
      <AboutSheetsSection />
      <AboutProductExpertiseSection />
      <AboutOperationsSection />
      <CTASection />
    </main>
  );
}
