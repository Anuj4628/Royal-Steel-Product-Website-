import QualityLayout from '../../components/quality/QualityLayout';
import { QUALITY_PAGE_CONTENT } from '../../data/qualityPages';

export default function MaterialTraceabilityPage() {
  const data = QUALITY_PAGE_CONTENT['material-traceability-and-documentation'];

  return (
    <QualityLayout pageData={data}>
      {/* Why Traceability Matters */}
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2]">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            WHY MATERIAL TRACEABILITY MATTERS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data.whyItMatters.map((item) => (
            <article
              key={item.title}
              className="rounded-[6px] border border-[#DFE3E8] bg-[#FAFBFC] p-5"
            >
              <h3 className="font-display text-[20px] font-bold uppercase leading-[1.15] text-royal-black">
                {item.title}
              </h3>
              <p className="mt-2.5 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Step-by-Step Traceability Workflow */}
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2]">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            ORDER-TO-DISPATCH TRACEABILITY WORKFLOW
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.steps.map((s) => (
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
      </div>

      {/* Documentation Categories */}
      <div>
        <div className="pb-3.5 mb-6 border-b border-[#EAEEF2]">
          <h2 className="font-nav text-[13px] font-bold uppercase tracking-[0.14em] text-royal-black">
            DOCUMENTATION &amp; CERTIFICATE AVAILABILITY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data.documentationCards.map((doc) => (
            <article
              key={doc.title}
              className="rounded-[6px] border border-[#DFE3E8] bg-[#F7F8FA] p-5"
            >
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
    </QualityLayout>
  );
}
