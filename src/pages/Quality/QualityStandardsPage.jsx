import QualityLayout from '../../components/quality/QualityLayout';
import { QUALITY_PAGE_CONTENT } from '../../data/qualityPages';

export default function QualityStandardsPage() {
  const data = QUALITY_PAGE_CONTENT['quality-standards-and-compliance'];

  return (
    <QualityLayout pageData={data}>
      {/* Standards Reference Grid */}
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            APPLICABLE PRODUCT &amp; MATERIAL STANDARDS
          </h2>
          <span className="font-body text-[13px] font-medium text-[#5A636E]">
            Aligned with Royal Steel&apos;s Product Catalogue
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.standardsGrid.map((row) => (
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
      </div>

      {/* Compliance Clarification */}
      <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-[#F7F8FA] p-5 sm:p-6">
        <h2 className="font-display text-[20px] font-bold uppercase text-royal-black">
          Order-Specific Compliance &amp; Documentation
        </h2>
        <p className="mt-2 font-body text-[14.5px] leading-[1.68] text-[#454D57]">
          {data.complianceClarification}
        </p>
      </div>
    </QualityLayout>
  );
}
