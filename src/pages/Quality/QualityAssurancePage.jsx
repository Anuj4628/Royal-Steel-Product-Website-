import QualityLayout from '../../components/quality/QualityLayout';
import { QUALITY_PAGE_CONTENT } from '../../data/qualityPages';
import { navigateTo } from '../../utils/router';
import { getQualityPageUrl } from '../../utils/seoRoutes';

export default function QualityAssurancePage() {
  const data = QUALITY_PAGE_CONTENT['quality-assurance'];

  return (
    <QualityLayout pageData={data}>
      {/* Core Quality Assurance Pillars */}
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            QUALITY ASSURANCE PRINCIPLES
          </h2>
          <span className="font-body text-[13px] font-medium text-[#5A636E]">
            Procurement, Stock Verification &amp; Dispatch Control
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {data.pillars.map((item) => (
            <article
              key={item.code}
              className="group rounded-[6px] border border-[#DFE3E8] bg-[#FAFBFC] p-5 sm:p-6 transition-all duration-200 hover:border-[#E31837]/50 hover:bg-white hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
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
      </div>

      {/* Scope Clarification & Cross-links */}
      <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-[#F7F8FA] p-5 sm:p-6">
        <h2 className="font-display text-[20px] font-bold uppercase text-royal-black">
          {data.workflowNoteTitle}
        </h2>
        <p className="mt-2 font-body text-[14.5px] leading-[1.68] text-[#454D57]">
          {data.workflowNoteBody}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={getQualityPageUrl('inspection-and-testing')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(getQualityPageUrl('inspection-and-testing'));
            }}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DCE1E7] bg-white px-4 py-2 font-nav text-[12.5px] font-semibold uppercase tracking-[0.05em] text-royal-black transition-colors hover:border-[#E31837] hover:text-[#E31837]"
          >
            Explore Inspection &amp; Testing →
          </a>
          <a
            href={getQualityPageUrl('material-traceability-and-documentation')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(getQualityPageUrl('material-traceability-and-documentation'));
            }}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DCE1E7] bg-white px-4 py-2 font-nav text-[12.5px] font-semibold uppercase tracking-[0.05em] text-royal-black transition-colors hover:border-[#E31837] hover:text-[#E31837]"
          >
            Material Traceability &amp; Docs →
          </a>
        </div>
      </div>
    </QualityLayout>
  );
}
