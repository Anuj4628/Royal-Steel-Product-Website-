import { useEffect } from 'react';
import MaterialNavigationSidebar from '../../components/products/MaterialNavigationSidebar';
import ProductInquirySection from '../../components/products/ProductInquirySection';
import ProductNavigationSidebar from '../../components/products/ProductNavigationSidebar';
import CTASection from '../../components/sections/CTASection';
import { toGradeSlug } from '../../data/gradeDetails';
import { getProductDescriptionEntry } from '../../data/productDescriptions';
import { getProductTypesForMaterial } from '../../data/productTypes';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';
import {
  getGradeSeoUrl,
  getProductCategorySeoUrl,
  getTypeSeoUrl,
} from '../../utils/seoRoutes';

/**
 * Reusable Material-Specific Product Description Page.
 * Desktop layout: Left Material Sidebar | Center Technical Content | Right Red Product Sidebar.
 * Mobile/Tablet: Collapsible sidebars + stacked content without overflow or overlap.
 */
export default function ProductDescriptionPage({ productSlug, materialSlug }) {
  const entry = getProductDescriptionEntry(productSlug, materialSlug);
  const { product, material } = entry;
  const typesResult = getProductTypesForMaterial(
    product.slug,
    material.id,
    material.name
  );

  // Refresh ScrollTrigger when navigating between materials or products
  useEffect(() => {
    const { ScrollTrigger } = getGsapWithScrollTrigger();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [product.slug, material.id]);

  const handleNavClick = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id="product-description-page" className="w-full bg-white">
      {/* Section 1 & 2: Breadcrumb + Dynamic Product-Material Heading */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-7 sm:py-9 lg:py-10">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
          <nav aria-label="Breadcrumb" className="mb-3.5">
            <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-body text-[12.5px] sm:text-[13px] font-medium text-[#555E68]">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleNavClick(event, '/')}
                  className="transition-colors hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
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
                  onClick={(event) => handleNavClick(event, '/#product')}
                  className="transition-colors hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Products
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li>
                <a
                  href={getProductCategorySeoUrl(product.slug)}
                  onClick={(event) => handleNavClick(event, getProductCategorySeoUrl(product.slug))}
                  className="transition-colors hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  {product.name}
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li>
                <span className="text-[#374049]">{material.name}</span>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {entry.heading}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-2.5 mb-2">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.16em] text-[#4A525D]">
                  {product.name} · {material.name}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[32px] sm:text-[40px] lg:text-[46px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                {entry.heading}
              </h1>

              <p className="mt-3 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57]">
                {entry.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3-Zone Layout: Left Material Sidebar | Center Description Content | Right Product Sidebar */}
      <section className="w-full bg-white py-8 sm:py-10 lg:py-12 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[215px_minmax(0,1fr)_215px] xl:grid-cols-[248px_minmax(0,1fr)_248px] desktop:grid-cols-[268px_minmax(0,1fr)_268px] gap-6 xl:gap-7 desktop:gap-8 items-start">
            {/* LEFT SIDEBAR: Available Materials for Current Product */}
            <div className="order-1 lg:order-1 lg:sticky lg:top-[128px]">
              <MaterialNavigationSidebar
                product={product}
                activeMaterialId={material.id}
              />
            </div>

            {/* CENTER: Main Industrial Technical Content */}
            <div className="order-2 lg:order-2 min-w-0 space-y-10">
              {/* Overview & Material Visual Showcase */}
              <div className="rounded-[6px] border border-[#DFE3E8] bg-white overflow-hidden shadow-[0_6px_20px_-14px_rgba(17,17,17,0.12)]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-block font-nav text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#E31837] mb-2">
                        MATERIAL OVERVIEW
                      </span>
                      <p className="font-body text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#374049]">
                        {entry.overview}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#EAEEF2]">
                        <span className="block font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B7480] mb-1">
                          TYPICAL INDUSTRIAL APPLICATIONS
                        </span>
                        <p className="font-body text-[13.5px] font-medium leading-[1.55] text-royal-black">
                          {entry.applications}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href="#product-inquiry"
                        className="inline-flex items-center gap-2 rounded-[4px] bg-[#E31837] px-5 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#C80D25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                      >
                        <span>Request a Quote</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="h-3.5 w-3.5"
                        >
                          <path
                            d="M8 3v10M8 13l-4-4M8 13l4-4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>

                      <a
                        href="#available-grades"
                        className="inline-flex items-center rounded-[4px] border border-[#D4DAE1] bg-white px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-[#23292F] transition-colors hover:border-royal-black hover:bg-[#F7F8FA]"
                      >
                        View Grades
                      </a>
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-white border-t md:border-t-0 md:border-l border-[#EAEEF2] p-4 sm:p-5 flex items-center justify-center">
                    <div className="aspect-[4/3] w-full flex items-center justify-center">
                      <img
                        src={material.image}
                        alt={material.imageAlt}
                        className="max-h-[230px] w-full object-contain object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Key Technical Information */}
              <section aria-labelledby="tech-specs-heading">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="tech-specs-heading"
                    className="font-display font-extrabold text-[26px] sm:text-[30px] uppercase leading-tight text-royal-black"
                  >
                    Technical Specifications
                  </h2>
                  <span className="font-body text-[12.5px] font-medium text-[#5A636E]">
                    Dependent on selected size, class &amp; order specification
                  </span>
                </div>

                <div className="rounded-[6px] border border-[#DFE3E8] overflow-hidden bg-white">
                  <dl className="divide-y divide-[#EAEEF2]">
                    {entry.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 sm:px-5 py-3.5 even:bg-[#FAFBFD]"
                      >
                        <dt className="sm:col-span-4 font-nav text-[13px] font-bold uppercase tracking-[0.04em] text-[#23292F]">
                          {spec.label}
                        </dt>
                        <dd className="sm:col-span-8 font-body text-[14px] leading-[1.55] text-[#454D57]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>

              {/* Section 5: Available Grades (Mandatory Section) */}
              <section id="available-grades" aria-labelledby="available-grades-heading">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAEEF2]">
                  <div>
                    <h2
                      id="available-grades-heading"
                      className="font-display font-extrabold text-[26px] sm:text-[30px] uppercase leading-tight text-royal-black"
                    >
                      Available Grades
                    </h2>
                    <p className="mt-1 font-body text-[13.5px] leading-[1.55] text-[#555E68]">
                      {entry.gradesNote}
                    </p>
                  </div>

                  <span className="inline-flex items-center rounded-[4px] border border-[#E31837]/25 bg-[#FFF5F6] px-3 py-1.5 font-nav text-[12px] font-bold tracking-[0.03em] text-[#E31837]">
                    {entry.astmSpec}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {entry.grades.map((grade) => {
                    const gradeSlug = toGradeSlug(grade);
                    const gradeHref = getGradeSeoUrl(product.slug, material.id, gradeSlug);

                    return (
                      <a
                        key={grade}
                        href={gradeHref}
                        onClick={(event) => handleNavClick(event, gradeHref)}
                        title={`View ${grade} ${product.name} specification details`}
                        className="group flex min-h-[54px] w-full items-center justify-between gap-2 rounded-[4px] border border-[#DCE1E7] bg-[#FAFBFD] px-3.5 py-2.5 text-left font-nav text-[13px] font-bold tracking-[0.02em] text-royal-black transition-all duration-150 hover:border-[#E31837] hover:bg-[#FFF5F6] hover:text-[#E31837] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                      >
                        <span className="leading-snug">{grade}</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 14 14"
                          fill="none"
                          className="h-3.5 w-3.5 shrink-0 text-[#9AA3AE] transition-transform duration-150 group-hover:text-[#E31837] group-hover:translate-x-0.5"
                        >
                          <path
                            d="M4.5 3L8.5 7L4.5 11"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    );
                  })}
                </div>
              </section>

              {/* Section 6: Types of [Product] — Conditional on Verified Folder Assets */}
              {typesResult.types.length > 0 && (
                <section id="product-types" aria-labelledby="product-types-heading">
                  <div className="mb-5 pb-3 border-b border-[#EAEEF2] flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h2
                        id="product-types-heading"
                        className="font-display font-extrabold text-[26px] sm:text-[30px] uppercase leading-tight text-royal-black"
                      >
                        {typesResult.heading}
                      </h2>
                      <p className="mt-1 font-body text-[13.5px] text-[#555E68]">
                        {material.name} {product.name.toLowerCase()} configurations supported by our
                        catalog assets.
                      </p>
                    </div>
                    <span className="font-body text-[12.5px] font-semibold text-[#5A636E]">
                      {typesResult.types.length} Types Available
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {typesResult.types.map((typeItem) => {
                      const typeHref = getTypeSeoUrl(product.slug, material.id, typeItem.slug);

                      return (
                        <a
                          key={typeItem.slug}
                          href={typeHref}
                          onClick={(event) => handleNavClick(event, typeHref)}
                          className="group flex flex-col overflow-hidden rounded-[6px] border border-[#DFE3E8] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E31837]/60 hover:shadow-[0_12px_26px_-12px_rgba(17,17,17,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#EAEEF2] bg-white p-3.5 flex items-center justify-center">
                            <img
                              src={typeItem.image}
                              alt={typeItem.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 px-4 py-3.5 bg-[#FAFBFC] text-royal-black transition-colors">
                            <span className="font-nav text-[13.5px] font-bold uppercase tracking-[0.03em] leading-snug group-hover:text-[#E31837]">
                              {typeItem.name}
                            </span>

                            <svg
                              aria-hidden="true"
                              viewBox="0 0 16 16"
                              fill="none"
                              className="h-4 w-4 shrink-0 text-[#8C95A0] transition-transform duration-200 group-hover:text-[#E31837] group-hover:translate-x-1"
                            >
                              <path
                                d="M3.5 8H12.5M12.5 8L9 4.5M12.5 8L9 11.5"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Section 7: Product-Specific Inquiry / Request a Quote */}
              <ProductInquirySection
                heading={entry.heading}
                astmSpec={entry.astmSpec}
              />
            </div>

            {/* RIGHT SIDEBAR: Existing Royal Steel Red Product Navigation */}
            <div className="order-3 lg:order-3 lg:sticky lg:top-[128px]">
              <ProductNavigationSidebar activeSlug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Existing Global CTA Section */}
      <CTASection />
    </main>
  );
}
