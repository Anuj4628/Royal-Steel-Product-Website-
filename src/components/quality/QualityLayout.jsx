import CTASection from '../sections/CTASection';
import { QUALITY_PAGES_NAV } from '../../data/qualityPages';
import { navigateTo } from '../../utils/router';

/**
 * Shared Quality Section Layout Shell.
 * Provides consistent breadcrumbs, compact industrial hero, right-side Quality Section
 * navigation sidebar, and shared CTASection across all four Quality pages.
 */
export default function QualityLayout({ pageData, children }) {
  const handleNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id={`quality-page-${pageData.slug}`} className="w-full bg-white">
      {/* Compact Quality Hero & Breadcrumb */}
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
                  href="/quality/quality-assurance"
                  onClick={(event) => handleNav(event, '/quality/quality-assurance')}
                  className="transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Quality
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {pageData.h1Prefix} {pageData.h1Accent}
              </li>
            </ol>
          </nav>

          {/* Split Hero Content + Relevant Industrial Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  {pageData.eyebrow}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[34px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                {pageData.h1Prefix}{' '}
                <span className="text-[#E31837]">{pageData.h1Accent}</span>
              </h1>

              <p className="mt-4 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57] max-w-2xl">
                {pageData.intro}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#get-quote"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById('get-quote')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#E31837] px-5 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                >
                  <span>Quality & Documentation Inquiry</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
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

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-[6px] border border-[#DCE1E7] bg-white shadow-[0_12px_28px_-14px_rgba(17,17,17,0.14)]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#181C21]">
                  <img
                    src={pageData.heroImage}
                    alt={pageData.heroImageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 bg-white border-t border-[#EAEEF2] font-body text-[12.5px] font-medium text-[#525A65]">
                  {pageData.heroCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Right-Side Quality Navigation Sidebar */}
      <section className="w-full bg-white py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 xl:gap-11 items-start">
            <div className="order-2 lg:order-1 lg:col-span-8 xl:col-span-9 space-y-8">
              {children}
            </div>

            {/* Right Sidebar: Quality Section Navigation */}
            <aside
              aria-label="Quality Section Navigation"
              className="order-1 lg:order-2 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[128px] rounded-[6px] bg-[#E31837] text-white shadow-[0_18px_36px_-14px_rgba(227,24,55,0.42)] overflow-hidden"
            >
              <div className="px-5 pt-5 pb-4 border-b border-white/20">
                <p className="font-nav text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
                  ROYAL STEEL QUALITY
                </p>
                <h2 className="mt-1 font-display text-[22px] font-extrabold uppercase tracking-[0.02em] text-white">
                  QUALITY SECTION
                </h2>
              </div>

              <nav aria-label="Quality Pages" className="p-2.5">
                <ul className="divide-y divide-white/15">
                  {QUALITY_PAGES_NAV.map((item) => {
                    const isCurrent = item.slug === pageData.slug;
                    return (
                      <li key={item.slug}>
                        <a
                          href={item.href}
                          onClick={(event) => handleNav(event, item.href)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`group flex items-center justify-between gap-2 px-3.5 py-3 rounded-[4px] font-nav text-[13px] font-semibold uppercase tracking-[0.04em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isCurrent
                              ? 'bg-white text-[#E31837] shadow-sm'
                              : 'text-white/95 hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          <span className="leading-snug">{item.title}</span>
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

      {/* Shared Global CTA Section */}
      <CTASection />
    </main>
  );
}
