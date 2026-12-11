import QualityLayout from '../../components/quality/QualityLayout';
import { QUALITY_PAGE_CONTENT } from '../../data/qualityPages';

export default function InspectionTestingPage() {
  const data = QUALITY_PAGE_CONTENT['inspection-and-testing'];

  return (
    <QualityLayout pageData={data}>
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            INSPECTION &amp; TESTING METHODS
          </h2>
          <span className="font-body text-[13px] font-medium text-[#5A636E]">
            Stock Checks &amp; Order-Specific Laboratory / NDT Verification
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.methods.map((method) => (
            <article
              key={method.title}
              className="flex flex-col rounded-[6px] border border-[#DFE3E8] bg-white overflow-hidden transition-all duration-200 hover:border-[#E31837]/50 hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
            >
              <div className="px-5 py-2.5 bg-[#F7F8FA] border-b border-[#EAEEF2]">
                <span className="font-nav text-[11px] font-bold uppercase tracking-[0.14em] text-[#E31837]">
                  {method.category}
                </span>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-display text-[22px] font-bold uppercase leading-[1.15] text-royal-black">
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
      </div>

      {/* Important Scope Clarification */}
      <div className="rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#E31837] bg-[#F7F8FA] p-5 sm:p-6">
        <h2 className="font-display text-[20px] font-bold uppercase text-royal-black">
          {data.clarificationTitle}
        </h2>
        <ul className="mt-3 space-y-2">
          {data.clarificationPoints.map((pt) => (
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
    </QualityLayout>
  );
}
