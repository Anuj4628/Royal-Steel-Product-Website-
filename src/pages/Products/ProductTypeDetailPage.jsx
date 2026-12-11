import { useEffect } from 'react';
import MaterialNavigationSidebar from '../../components/products/MaterialNavigationSidebar';
import ProductInquirySection from '../../components/products/ProductInquirySection';
import ProductNavigationSidebar from '../../components/products/ProductNavigationSidebar';
import CTASection from '../../components/sections/CTASection';
import { getProductBySlug } from '../../data/productMaterials';
import { getProductTypeDetail } from '../../data/productTypeDetails';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';
import { getMaterialSeoUrl, getProductCategorySeoUrl } from '../../utils/seoRoutes';

/**
 * Reusable Product Type Detail Page for supported product forms
 * (Flange Types, Butt Weld Fitting Types, Fastener Types) under a verified material context.
 */
export default function ProductTypeDetailPage({ productSlug, materialSlug, typeSlug }) {
  const detail = getProductTypeDetail(productSlug, materialSlug, typeSlug);
  const fallbackProduct = getProductBySlug(productSlug);

  useEffect(() => {
    const { ScrollTrigger } = getGsapWithScrollTrigger();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [productSlug, materialSlug, typeSlug]);

  const handleNavClick = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  if (!detail) {
    return (
      <main className="w-full bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-display font-extrabold text-[32px] uppercase text-royal-black">
            Product Type Not Available
          </h1>
          <p className="mt-3 font-body text-[15px] text-[#454D57]">
            This product configuration does not exist in our verified catalogue for the selected material.
          </p>
          <a
            href={getProductCategorySeoUrl(fallbackProduct.slug)}
            onClick={(e) => handleNavClick(e, getProductCategorySeoUrl(fallbackProduct.slug))}
            className="mt-6 inline-flex items-center rounded-[4px] bg-[#E31837] px-6 py-3 font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#C80D25]"
          >
            Return to {fallbackProduct.name}
          </a>
        </div>
        <CTASection />
      </main>
    );
  }

  const { product, material, typeItem, profile } = detail;
  const parentCategoryPath = getProductCategorySeoUrl(product.slug);
  const parentMaterialPath = getMaterialSeoUrl(product.slug, material.id);
  const fullTypeTitle = `${material.name} ${typeItem.name}`;

  const specRows = [
    { label: 'Product Configuration', value: typeItem.name },
    { label: 'Parent Category', value: product.name },
    { label: 'Selected Material', value: material.name },
    { label: 'Applicable Material Spec', value: detail.astmSpec },
    { label: 'Dimensional Standards', value: profile.dimensionalStandards },
    { label: 'Design Geometry & Purpose', value: profile.geometryPurpose },
    { label: 'Common Variations', value: profile.configurations },
    { label: 'Ratings / Schedule Scope', value: profile.pressureScope },
    { label: 'Inspection & Testing', value: profile.inspection },
  ];

  return (
    <main id="product-type-detail-page" className="w-full bg-white">
      {/* Breadcrumb & Hero Heading */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-7 sm:py-9 lg:py-10">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
          <nav aria-label="Breadcrumb" className="mb-3.5">
            <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-body text-[12.5px] sm:text-[13px] font-medium text-[#555E68]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, '/')}
                  className="transition-colors hover:text-[#E31837]"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">/</li>
              <li>
                <a
                  href="/#product"
                  onClick={(e) => handleNavClick(e, '/#product')}
                  className="transition-colors hover:text-[#E31837]"
                >
                  Products
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">/</li>
              <li>
                <a
                  href={parentCategoryPath}
                  onClick={(e) => handleNavClick(e, parentCategoryPath)}
                  className="transition-colors hover:text-[#E31837]"
                >
                  {product.name}
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">/</li>
              <li>
                <a
                  href={parentMaterialPath}
                  onClick={(e) => handleNavClick(e, parentMaterialPath)}
                  className="transition-colors hover:text-[#E31837]"
                >
                  {detail.materialHeading}
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">/</li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {typeItem.name}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.15em] text-[#4A525D]">
                  {detail.sectionHeading} · {material.name}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[32px] sm:text-[40px] lg:text-[46px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                {material.name}{' '}
                <span className="text-[#E31837]">{typeItem.name}</span>
              </h1>

              <p className="mt-3 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57]">
                {profile.geometryPurpose}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={parentMaterialPath}
                onClick={(e) => handleNavClick(e, parentMaterialPath)}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#D4DAE1] bg-white px-4 py-2.5 font-nav text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#23292F] transition-colors hover:border-[#E31837] hover:text-[#E31837]"
              >
                <span aria-hidden="true">&larr;</span>
                <span>All {material.name} {product.name}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3-Zone Layout */}
      <section className="w-full bg-white py-8 sm:py-10 lg:py-12 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[215px_minmax(0,1fr)_215px] xl:grid-cols-[248px_minmax(0,1fr)_248px] desktop:grid-cols-[268px_minmax(0,1fr)_268px] gap-6 xl:gap-7 desktop:gap-8 items-start">
            {/* LEFT SIDEBAR: Material Navigation */}
            <div className="order-1 lg:order-1 lg:sticky lg:top-[128px]">
              <MaterialNavigationSidebar
                product={product}
                activeMaterialId={material.id}
              />
            </div>

            {/* CENTER: Product Type Details */}
            <div className="order-2 lg:order-2 min-w-0 space-y-10">
              {/* Overview & Supplied Material-Specific Image */}
              <div className="rounded-[6px] border border-[#DFE3E8] bg-white overflow-hidden shadow-[0_6px_20px_-14px_rgba(17,17,17,0.12)]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="inline-block font-nav text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#E31837] mb-2">
                        ENGINEERING PURPOSE &amp; DESIGN
                      </span>
                      <p className="font-body text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#374049]">
                        {profile.designAdvantage}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#EAEEF2]">
                        <span className="block font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B7480] mb-1">
                          TYPICAL INDUSTRIAL APPLICATIONS
                        </span>
                        <p className="font-body text-[13.5px] font-medium leading-[1.6] text-royal-black">
                          {profile.applications}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href="#product-inquiry"
                        className="inline-flex items-center gap-2 rounded-[4px] bg-[#E31837] px-5 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#C80D25]"
                      >
                        <span>Enquire About {typeItem.name}</span>
                      </a>
                      <a
                        href="#type-grades"
                        className="inline-flex items-center rounded-[4px] border border-[#D4DAE1] bg-white px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.04em] text-[#23292F] hover:border-royal-black"
                      >
                        View {material.name} Grades
                      </a>
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-white border-t md:border-t-0 md:border-l border-[#EAEEF2] p-4 sm:p-5 flex flex-col items-center justify-center">
                    <div className="aspect-[4/3] w-full flex items-center justify-center">
                      <img
                        src={typeItem.image}
                        alt={typeItem.imageAlt}
                        className="max-h-[220px] w-full object-contain object-center"
                      />
                    </div>
                    <span className="mt-2 font-body text-[11.5px] text-center text-[#6B7480]">
                      Representative configuration visual · Material metallurgy certified per MTC
                    </span>
                  </div>
                </div>
              </div>

              {/* Technical Parameters */}
              <section aria-labelledby="type-specs-heading">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="type-specs-heading"
                    className="font-display font-extrabold text-[26px] sm:text-[30px] uppercase leading-tight text-royal-black"
                  >
                    Dimensional &amp; Technical Overview
                  </h2>
                  <span className="font-body text-[12.5px] font-medium text-[#5A636E]">
                    Exact ratings vary with standard, size &amp; schedule
                  </span>
                </div>

                <div className="rounded-[6px] border border-[#DFE3E8] overflow-hidden bg-white">
                  <dl className="divide-y divide-[#EAEEF2]">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 sm:px-5 py-3.5 even:bg-[#FAFBFD]"
                      >
                        <dt className="sm:col-span-4 font-nav text-[13px] font-bold uppercase tracking-[0.04em] text-[#23292F]">
                          {row.label}
                        </dt>
                        <dd className="sm:col-span-8 font-body text-[14px] leading-[1.6] text-[#454D57]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>

              {/* Applicable Material Grades for this Product Type */}
              <section id="type-grades" aria-labelledby="type-grades-heading">
                <div className="mb-4 pb-3 border-b border-[#EAEEF2]">
                  <h2
                    id="type-grades-heading"
                    className="font-display font-extrabold text-[24px] sm:text-[28px] uppercase leading-tight text-royal-black"
                  >
                    Compatible {material.name} Grades
                  </h2>
                  <p className="mt-1 font-body text-[13px] text-[#555E68]">
                    Select a grade under {detail.astmSpec} to view its dedicated grade specification page.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {detail.compatibleGrades.map((gradeItem) => (
                    <a
                      key={gradeItem.label}
                      href={gradeItem.href}
                      onClick={(e) => handleNavClick(e, gradeItem.href)}
                      className="group flex min-h-[52px] items-center justify-between gap-2 rounded-[4px] border border-[#DCE1E7] bg-[#FAFBFD] px-3.5 py-2.5 font-nav text-[13px] font-bold tracking-[0.02em] text-royal-black transition-all duration-150 hover:border-[#E31837] hover:bg-[#FFF5F6] hover:text-[#E31837]"
                    >
                      <span className="leading-snug">{gradeItem.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#8C95A0] transition-transform duration-150 group-hover:text-[#E31837] group-hover:translate-x-0.5"
                      >
                        &rarr;
                      </span>
                    </a>
                  ))}
                </div>
              </section>

              {/* Other Material Contexts for This Product Type */}
              <section aria-labelledby="type-materials-heading">
                <h2
                  id="type-materials-heading"
                  className="font-display font-extrabold text-[22px] sm:text-[26px] uppercase leading-tight text-royal-black mb-3"
                >
                  View {typeItem.name} in Other Materials
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {detail.crossMaterialLinks.map((m) => (
                    <a
                      key={m.id}
                      href={m.href}
                      onClick={(e) => handleNavClick(e, m.href)}
                      aria-current={m.isCurrent ? 'page' : undefined}
                      className={`inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-2 font-nav text-[12.5px] font-semibold uppercase tracking-[0.03em] transition-colors ${
                        m.isCurrent
                          ? 'bg-[#E31837] text-white'
                          : 'border border-[#DCE1E7] bg-white text-[#23292F] hover:border-[#E31837] hover:text-[#E31837]'
                      }`}
                    >
                      <span>{m.name}</span>
                    </a>
                  ))}
                </div>
              </section>

              {/* Related Product Types in the Same Material */}
              {detail.relatedTypes.length > 0 && (
                <section aria-labelledby="related-types-heading">
                  <div className="mb-4 pb-3 border-b border-[#EAEEF2]">
                    <h2
                      id="related-types-heading"
                      className="font-display font-extrabold text-[24px] sm:text-[28px] uppercase leading-tight text-royal-black"
                    >
                      Other {material.name} {product.name}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {detail.relatedTypes.slice(0, 6).map((relType) => (
                      <a
                        key={relType.slug}
                        href={relType.href}
                        onClick={(e) => handleNavClick(e, relType.href)}
                        className="group flex flex-col overflow-hidden rounded-[6px] border border-[#DFE3E8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E31837]/60 hover:shadow-[0_12px_24px_-12px_rgba(17,17,17,0.16)]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#EAEEF2] bg-white p-3.5 flex items-center justify-center">
                          <img
                            src={relType.image}
                            alt={relType.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#FAFBFC] text-royal-black">
                          <span className="font-nav text-[13px] font-bold uppercase tracking-[0.03em] group-hover:text-[#E31837]">
                            {relType.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-[#8C95A0] transition-transform group-hover:text-[#E31837] group-hover:translate-x-1"
                          >
                            &rarr;
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* Standards Summary */}
              <section className="rounded-[6px] border border-[#E5E8EC] bg-[#FAFBFD] px-5 py-4">
                <span className="font-nav text-[12px] font-bold uppercase tracking-[0.1em] text-[#23292F]">
                  Referenced Standards:{' '}
                </span>
                <span className="font-body text-[13.5px] text-[#4A525D]">
                  {profile.sources.join(' · ')}
                </span>
              </section>

              {/* Inquiry Form */}
              <ProductInquirySection
                heading={fullTypeTitle}
                selectedType={fullTypeTitle}
                sectionTitle={`Enquire About ${typeItem.name}`}
                astmSpec={detail.astmSpec}
              />
            </div>

            {/* RIGHT SIDEBAR: Existing Royal Steel Red Product Navigation */}
            <div className="order-3 lg:order-3 lg:sticky lg:top-[128px]">
              <ProductNavigationSidebar activeSlug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
