import { useEffect, useRef } from 'react';
import MaterialCard from '../../components/products/MaterialCard';
import ProductNavigationSidebar from '../../components/products/ProductNavigationSidebar';
import CTASection from '../../components/sections/CTASection';
import { getProductBySlug } from '../../data/productMaterials';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';

/**
 * Reusable Material Selection Page Template for all Royal Steel product categories.
 * Renders a compact dynamic Product Hero + Breadcrumb, Material Cards grid,
 * Right-side Royal Red Product Navigation Sidebar, and the existing CTASection.
 */
export default function ProductMaterialPage({ slug }) {
  const product = getProductBySlug(slug);
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Subtle card entrance and ScrollTrigger refresh when product category changes
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    let ctx;

    if (!prefersReducedMotion && gridRef.current) {
      ctx = gsap.context(() => {
        gsap.from('[data-material-card]', {
          opacity: 0,
          y: 14,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        });
      }, gridRef);
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [slug, prefersReducedMotion]);

  const handleBreadcrumbNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id="product-material-page" className="w-full bg-white">
      {/* Compact Product Hero & Breadcrumb */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 font-body text-[13px] font-medium text-[#555E68]">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleBreadcrumbNav(event, '/')}
                  className="transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li>
                <a
                  href="/#product"
                  onClick={(event) => handleBreadcrumbNav(event, '/#product')}
                  className="transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Products
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {product.name}
              </li>
            </ol>
          </nav>

          {/* Hero Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  {product.eyebrow}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[34px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                {product.headingPrefix}{' '}
                <span className="text-[#E31837]">{product.headingAccent}</span>
              </h1>

              <p className="mt-3.5 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57]">
                {product.description}
              </p>
            </div>

            <div className="shrink-0">
              <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-[#DCE1E7] bg-white px-4 py-2.5 shadow-[0_2px_8px_rgba(17,17,17,0.04)]">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#E31837]" />
                <span className="font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-royal-black">
                  {product.materials.length} Material Categories
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout: Material Cards Grid (Left) + Royal Red Navigation Sidebar (Right) */}
      <section className="w-full bg-white py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 xl:gap-11 items-start">
            {/* LEFT / MAIN AREA: Material Category Grid */}
            <div className="order-2 lg:order-1 lg:col-span-8 xl:col-span-9">
              <div className="pb-4 mb-6 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
                  SELECT MATERIAL CATEGORY
                </h2>
                <span className="font-body text-[13px] font-medium text-[#5A636E]">
                  Showing {product.materials.length} categories for {product.name}
                </span>
              </div>

              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {product.materials.map((material) => (
                  <MaterialCard
                    key={`${product.slug}-${material.id}`}
                    material={material}
                    productSlug={product.slug}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT AREA: Dedicated Royal Steel Red Product Navigation Sidebar */}
            <div className="order-1 lg:order-2 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[128px]">
              <ProductNavigationSidebar activeSlug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Existing Global CTA Section */}
      <CTASection />
    </main>
  );
}
