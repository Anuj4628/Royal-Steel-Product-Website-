import CTASection from '../../components/sections/CTASection';
import { QUALITY_PAGE_CONTENT } from '../../data/qualityPages';
import { navigateTo } from '../../utils/router';

/**
 * Unified Quality Page for Royal Steel.
 * Renders all four Quality sections in sequence (Quality Assurance, Inspection & Testing,
 * Material Traceability & Documentation, and Quality Standards & Compliance),
 * followed by the shared CTASection and global Footer.
 */
export default function QualityPage() {
  const qa = QUALITY_PAGE_CONTENT['quality-assurance'];
  const it = QUALITY_PAGE_CONTENT['inspection-and-testing'];
  const mt = QUALITY_PAGE_CONTENT['material-traceability-and-documentation'];
  const qs = QUALITY_PAGE_CONTENT['quality-standards-and-compliance'];

  const handleNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id="quality-page" className="w-full bg-white">
      {/* Compact Quality Hero & Breadcrumb */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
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
              <li aria-current="page" className="font-semibold text-[#E31837]">
                Quality
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  {qa.eyebrow}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[34px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                Quality <span className="text-[#E31837]">Assurance &amp; Standards</span>
              </h1>

              <p className="mt-4 font-body text-[15px] sm:text-[16px] leading-[1.68] text-[#454D57] max-w-2xl">
                {qa.intro}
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
                  <span>Quality &amp; Documentation Inquiry</span>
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
                    src={qa.heroImage}
                    alt={qa.heroImageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 bg-white border-t border-[#EAEEF2] font-body text-[12.5px] font-medium text-[#525A65]">
                  {qa.heroCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: QUALITY ASSURANCE */}
      <section id="quality-assurance" className="w-full bg-white py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="pb-3.5 border-b border-[#EAEEF2] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                01 · QUALITY MANAGEMENT
              </p>
              <h2 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black">
                Quality Assurance
              </h2>
            </div>
            <span className="font-body text-[13px] font-medium text-[#5A636E]">
              Procurement, Stock Verification &amp; Dispatch Control
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {qa.pillars.map((item) => (
              <article
                key={item.code}
                className="rounded-[6px] border border-[#DFE3E8] bg-[#FAFBFC] p-5 sm:p-6 transition-all duration-200 hover:border-[#E31837]/50 hover:bg-white hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
              >
                <span className="inline-block font-nav text-[12px] font-bold tracking-[0.14em] text-[#E31837]">
                  {item.code}
                </span>
                <h3 className="mt-2 font-display text-[21px] font-bold uppercase leading-[1.15] text-royal-black">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-[#F7F8FA] p-5 sm:p-6">
            <h3 className="font-display text-[20px] font-bold uppercase text-royal-black">
              {qa.workflowNoteTitle}
            </h3>
            <p className="mt-2 font-body text-[14.5px] leading-[1.68] text-[#454D57]">
              {qa.workflowNoteBody}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSPECTION & TESTING */}
      <section id="inspection-and-testing" className="w-full bg-[#F7F8FA] py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="pb-3.5 border-b border-[#DCE1E7] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                02 · VERIFICATION METHODS
              </p>
              <h2 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black">
                Inspection &amp; Testing
              </h2>
            </div>
            <span className="font-body text-[13px] font-medium text-[#5A636E]">
              Stock Checks &amp; Order-Specific Laboratory / NDT Verification
            </span>
          </div>

          <p className="font-body text-[15px] leading-[1.68] text-[#454D57] max-w-3xl">
            {it.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {it.methods.map((method) => (
              <article
                key={method.title}
                className="flex flex-col rounded-[6px] border border-[#DFE3E8] bg-white overflow-hidden transition-all duration-200 hover:border-[#E31837]/50 hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
              >
                <div className="px-5 py-2.5 bg-[#FAFBFC] border-b border-[#EAEEF2]">
                  <span className="font-nav text-[11px] font-bold uppercase tracking-[0.14em] text-[#E31837]">
                    {method.category}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-[21px] font-bold uppercase leading-[1.15] text-royal-black">
                    {method.title}
                  </h3>
                  <p className="mt-2.5 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                    {method.description}
                  </p>
                  <p className="mt-4 pt-3.5 border-t border-[#EAEEF2] font-body text-[13px] leading-[1.55] text-[#2B3138]">
                    <strong className="font-semibold text-royal-black">Applicability:</strong>{' '}
                    {method.applicability}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-white p-5 sm:p-6">
            <h3 className="font-display text-[20px] font-bold uppercase text-royal-black">
              {it.clarificationTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {it.clarificationPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 font-body text-[14px] leading-[1.62] text-[#454D57]"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E31837] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: MATERIAL TRACEABILITY & DOCUMENTATION */}
      <section id="material-traceability-and-documentation" className="w-full bg-white py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="pb-3.5 border-b border-[#EAEEF2] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                03 · HEAT &amp; BATCH TRACKING
              </p>
              <h2 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black">
                Material Traceability &amp; Documentation
              </h2>
            </div>
            <span className="font-body text-[13px] font-medium text-[#5A636E]">
              Identification, MTCs &amp; Dispatch Records
            </span>
          </div>

          <p className="font-body text-[15px] leading-[1.68] text-[#454D57] max-w-3xl">
            {mt.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {mt.whyItMatters.map((item) => (
              <article key={item.title} className="rounded-[6px] border border-[#DFE3E8] bg-[#FAFBFC] p-5">
                <h3 className="font-display text-[20px] font-bold uppercase leading-[1.15] text-royal-black">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mt.steps.map((s) => (
              <div
                key={s.step}
                className="rounded-[6px] border border-[#DFE3E8] border-t-[3px] border-t-[#E31837] bg-white p-5"
              >
                <span className="font-display text-[26px] font-extrabold text-[#E31837]">
                  {s.step}
                </span>
                <h3 className="mt-1.5 font-display text-[18px] font-bold uppercase leading-[1.2] text-royal-black">
                  {s.title}
                </h3>
                <p className="mt-2 font-body text-[13.5px] leading-[1.6] text-[#4A525D]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {mt.documentationCards.map((doc) => (
              <article key={doc.title} className="rounded-[6px] border border-[#DFE3E8] bg-[#F7F8FA] p-5">
                <h3 className="font-display text-[19px] font-bold uppercase leading-[1.2] text-royal-black">
                  {doc.title}
                </h3>
                <p className="mt-2.5 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                  {doc.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: QUALITY STANDARDS & COMPLIANCE */}
      <section id="quality-standards-and-compliance" className="w-full bg-[#F7F8FA] py-10 sm:py-12 lg:py-14 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="pb-3.5 border-b border-[#DCE1E7] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                04 · PRODUCT &amp; MATERIAL CODES
              </p>
              <h2 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black">
                Quality Standards &amp; Compliance
              </h2>
            </div>
            <span className="font-body text-[13px] font-medium text-[#5A636E]">
              Aligned with Royal Steel&apos;s Product Catalogue
            </span>
          </div>

          <p className="font-body text-[15px] leading-[1.68] text-[#454D57] max-w-3xl">
            {qs.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {qs.standardsGrid.map((row) => (
              <article
                key={row.product}
                className="rounded-[6px] border border-[#DFE3E8] bg-white p-5 sm:p-6 transition-all duration-200 hover:border-[#E31837]/50 hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
              >
                <h3 className="font-display text-[22px] font-bold uppercase leading-[1.15] text-[#E31837]">
                  {row.product}
                </h3>
                <dl className="mt-3.5 space-y-2.5 text-[13.5px] font-body">
                  <div>
                    <dt className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#555E68]">
                      Dimensional / Product Standards
                    </dt>
                    <dd className="mt-0.5 font-medium text-royal-black">{row.dimensional}</dd>
                  </div>
                  <div>
                    <dt className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#555E68]">
                      Common Material Specifications
                    </dt>
                    <dd className="mt-0.5 font-medium text-royal-black">{row.materialSpecs}</dd>
                  </div>
                  <div className="pt-2 border-t border-[#EAEEF2]">
                    <dd className="text-[13px] text-[#4A525D]">{row.note}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-white p-5 sm:p-6">
            <h3 className="font-display text-[20px] font-bold uppercase text-royal-black">
              Order-Specific Compliance &amp; Documentation
            </h3>
            <p className="mt-2 font-body text-[14.5px] leading-[1.68] text-[#454D57]">
              {qs.complianceClarification}
            </p>
          </div>
        </div>
      </section>

      {/* Shared Global CTA Section */}
      <CTASection />
    </main>
  );
}
