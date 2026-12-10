import { useEffect } from 'react';
import HeroSection from '../../components/sections/HeroSection';
import ProductsSection from '../../components/sections/ProductsSection';
import WhyChooseUs from '../../components/sections/WhyChooseUs';
import IndustriesSection from '../../components/sections/IndustriesSection';
import ClientsSection from '../../components/sections/ClientsSection';
import ExportCountriesSection from '../../components/sections/ExportCountriesSection';
import CTASection from '../../components/sections/CTASection';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

export default function Home() {
  useEffect(() => {
    const { ScrollTrigger } = getGsapWithScrollTrigger();
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <main>
      <HeroSection />
      <ProductsSection />
      <WhyChooseUs />
      <IndustriesSection />
      <ClientsSection />
      <ExportCountriesSection />
      <CTASection />
    </main>
  );
}
