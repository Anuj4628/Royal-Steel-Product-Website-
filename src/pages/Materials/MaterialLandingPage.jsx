import { useEffect, useRef } from 'react';
import CTASection from '../../components/sections/CTASection';
import {
  MATERIAL_LANDING_DEFINITIONS,
  getMaterialLandingData,
} from '../../data/materialLandingPages';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';
import { getMaterialLandingUrl } from '../../utils/seoRoutes';

/**
 * Dedicated Material Landing Page Template.
 * Displays material-specific heading, metallurgical overview, and a curated grid
 * containing only the product/material combinations genuinely stocked by Royal Steel.
 */
export default function MaterialLandingPage({ materialSlug }) {
  const materialData = getMaterialLandingData(materialSlug);
  const gridRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    let ctx;

    if (!prefersReducedMotion && gridRef.current) {
      ctx = gsap.context(() => {
        gsap.from('[data-material-product-card]', {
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
  }, [materialSlug, prefersReducedMotion]);

  const handleNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id="material-landing-page" className="w-full bg-white">
      {/* Compact Material Hero & Breadcrumb */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 font-body text-[13px] font-medium text-[#555E68]">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleNav(event, '/')}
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
                  href="/#material"
                  onClick={(event) => handleNav(event, '/#material')}
                  className="transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Materials
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {materialData.name}
              </li>
            </ol>
          </nav>

          {/* Hero Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  {materialData.eyebrow}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[34px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                {materialData.h1Prefix}{' '}
                <span className="text-[#E31837]">{materialData.h1Accent}</span>
              </h1>

              <p className="mt-3.5 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57]">
                {materialData.intro}
              </p>
            </div>

            <div className="shrink-0">
              <div className="inline-flex items-center gap-2.5 rounded-[4px] border border-[#DCE1E7] bg-white px-4 py-2.5 shadow-[0_2px_8px_rgba(17,17,17,0.04)]">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#E31837]" />
                <span className="font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-royal-black">
                  {materialData.products.length}{' '}
                  {materialData.products.length === 1 ? 'Product Category' : 'Product Categories'}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Technical Highlights */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
            {materialData.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-[4px] border border-[#E2E6EA] bg-white px-4 py-3.5"
              >
                <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                  {item.label}
                </p>
                <p className="mt-1 font-body text-[13.5px] sm:text-[14px] font-medium leading-[1.5] text-[#2B3138]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content: Product Catalogue Grid + Material Quick-Switch Sidebar */}
      <section className="w-full bg-white py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 xl:gap-11 items-start">
            {/* LEFT / MAIN AREA: Available Products in Selected Material */}
            <div className="order-2 lg:order-1 lg:col-span-8 xl:col-span-9">
              <div className="pb-4 mb-6 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
                  AVAILABLE {materialData.name.toUpperCase()} PRODUCTS
                </h2>
                <span className="font-body text-[13px] font-medium text-[#5A636E]">
                  Showing {materialData.products.length}{' '}
                  {materialData.products.length === 1 ? 'product' : 'products'} in{' '}
                  {materialData.name}
                </span>
              </div>

              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {materialData.products.map((item) => (
                  <article
                    key={`${materialData.slug}-${item.productSlug}`}
                    data-material-product-card
                    className="group relative flex flex-col overflow-hidden rounded-[6px] border border-[#DFE3E8] bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#E31837]/55 hover:shadow-[0_18px_36px_-14px_rgba(17,17,17,0.16)]"
                  >
                    <span
                      aria-hidden="true"
                      className="block h-[3px] w-full bg-[#ECEFF3] transition-colors duration-200 group-hover:bg-[#E31837]"
                    />

                    {/* Uniform studio image container */}
                    <a
                      href={item.href}
                      onClick={(event) => handleNav(event, item.href)}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EAEEF2] bg-white p-4 flex items-center justify-center"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    </a>

                    {/* Card Body & Explore CTA */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6 bg-[#FAFBFC]">
                      <h3 className="font-display font-bold text-[21px] sm:text-[23px] leading-[1.12] tracking-[0.012em] uppercase text-royal-black transition-colors duration-200 group-hover:text-[#E31837]">
                        <a
                          href={item.href}
                          onClick={(event) => handleNav(event, item.href)}
                          className="focus-visible:outline-none focus-visible:underline"
                        >
                          {item.title}
                        </a>
                      </h3>

                      <p className="mt-2.5 flex-1 font-body text-[14px] leading-[1.62] text-[#4A525D]">
                        {item.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#E6EAEF]">
                        <a
                          href={item.href}
                          onClick={(event) => handleNav(event, item.href)}
                          className="inline-flex w-full items-center justify-between rounded-[4px] bg-[#181C21] px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#C80D25] group-hover:bg-[#E31837] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                        >
                          <span>Explore Product</span>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          >
                            <path
                              d="M3 8H13M13 8L9 4M13 8L9 12"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* RIGHT AREA: Dedicated Royal Steel Red Materials Navigation Sidebar */}
            <aside
              aria-label="Explore Materials"
              className="order-1 lg:order-2 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[128px] rounded-[6px] bg-[#E31837] text-white shadow-[0_18px_36px_-14px_rgba(227,24,55,0.42)] overflow-hidden"
            >
              <div className="px-5 pt-5 pb-4 border-b border-white/20">
                <p className="font-nav text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
                  ROYAL STEEL CATALOGUE
                </p>
                <h2 className="mt-1 font-display text-[22px] font-extrabold uppercase tracking-[0.02em] text-white">
                  EXPLORE MATERIALS
                </h2>
              </div>

              <nav aria-label="All Material Categories" className="p-2.5">
                <ul className="divide-y divide-white/15">
                  {MATERIAL_LANDING_DEFINITIONS.map((mat) => {
                    const isCurrent = mat.slug === materialData.slug;
                    const matUrl = getMaterialLandingUrl(mat.slug);
                    return (
                      <li key={mat.slug}>
                        <a
                          href={matUrl}
                          onClick={(event) => handleNav(event, matUrl)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-[4px] font-nav text-[13px] font-semibold uppercase tracking-[0.04em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isCurrent
                              ? 'bg-white text-[#E31837] shadow-sm'
                              : 'text-white/95 hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          <span className="leading-snug">{mat.name}</span>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                              isCurrent ? 'text-[#E31837]' : 'text-white/80 group-hover:translate-x-0.5'
                            }`}
                          >
                            <path
                              d="M6 3.5L10.5 8L6 12.5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </section>

      {/* Existing Global CTA Section */}
      <CTASection />
    </main>
  );
}
