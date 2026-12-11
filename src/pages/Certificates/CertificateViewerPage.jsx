import { useEffect, useState } from 'react';
import CTASection from '../../components/sections/CTASection';
import { getCertificateBySlug } from '../../data/certificates';
import { navigateTo } from '../../utils/router';

/**
 * Dedicated Certificate Viewing Page.
 * Displays concise verified document metadata alongside the full original certificate
 * framed cleanly inside a centered card (no clipped iframe or browser PDF toolbar),
 * with Page switching, click-to-zoom lightbox, Open in New Tab, and Download controls.
 */
export default function CertificateViewerPage({ certificateSlug }) {
  const cert = getCertificateBySlug(certificateSlug);
  const pages = cert.previewPages || [];
  const [activePageIdx, setActivePageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const currentPage = pages[activePageIdx] || pages[0];

  useEffect(() => {
    setActivePageIdx(0);
    setZoomOpen(false);
  }, [certificateSlug]);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setZoomOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const handleNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  return (
    <main id="certificate-viewer-page" className="w-full bg-white">
      {/* Compact Certificate Header & Breadcrumb */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-8 sm:py-10">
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
              <li>
                <span className="text-[#555E68]">Certificates</span>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                {cert.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span aria-hidden="true" className="h-[3px] w-7 bg-[#E31837] shrink-0" />
                <span className="font-body text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  {cert.documentType}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.02] tracking-[0.005em] uppercase text-royal-black">
                {cert.title}
              </h1>
            </div>

            {/* Original Document Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#E31837] px-5 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
              >
                <span>Open PDF in New Tab</span>
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                  <path
                    d="M6.5 3.5H3.5V12.5H12.5V9.5M9.5 3.5H12.5M12.5 3.5V6.5M12.5 3.5L7 9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href={cert.fileUrl}
                download={cert.fileName}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#23292F] bg-white px-5 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-royal-black transition-colors duration-200 hover:bg-[#181C21] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181C21] focus-visible:ring-offset-2"
              >
                <span>Download PDF</span>
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                  <path
                    d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13H13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Document Summary + Full-Fit Certificate Card */}
      <section className="w-full bg-white py-8 sm:py-10 lg:py-12 border-b border-[#E6EAEF]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Concise Verified Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-[4px] border border-[#E2E6EA] bg-[#FAFBFC] px-4 py-3.5">
              <p className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                Issuing Authority
              </p>
              <p className="mt-1 font-body text-[13.5px] font-medium text-royal-black">
                {cert.issuingOrganization}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#E2E6EA] bg-[#FAFBFC] px-4 py-3.5">
              <p className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                Registration Number
              </p>
              <p className="mt-1 font-body text-[14px] font-semibold text-royal-black">
                {cert.registrationNumber}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#E2E6EA] bg-[#FAFBFC] px-4 py-3.5">
              <p className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                Enterprise &amp; Activity
              </p>
              <p className="mt-1 font-body text-[13.5px] font-medium text-royal-black">
                {cert.enterpriseName} · {cert.majorActivity}
              </p>
            </div>
            <div className="rounded-[4px] border border-[#E2E6EA] bg-[#FAFBFC] px-4 py-3.5">
              <p className="font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                Registration Date
              </p>
              <p className="mt-1 font-body text-[13.5px] font-medium text-royal-black">
                {cert.registrationDate} ({cert.enterpriseType})
              </p>
            </div>
          </div>

          {/* Centered Framed Certificate Card — Full Document Fits Cleanly */}
          <div className="mx-auto max-w-[760px] rounded-[8px] border border-[#DCE1E7] border-t-[4px] border-t-[#E31837] bg-white shadow-[0_22px_48px_-18px_rgba(17,17,17,0.18)] overflow-hidden">
            {/* Card Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#181C21] text-white">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#E31837]" aria-hidden="true" />
                <span className="font-nav text-[12px] font-semibold uppercase tracking-[0.08em]">
                  {cert.title} · {cert.registrationNumber}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {pages.length > 1 && (
                  <div className="inline-flex rounded-[4px] bg-white/10 p-0.5" role="tablist" aria-label="Certificate pages">
                    {pages.map((p, idx) => (
                      <button
                        key={p.label}
                        type="button"
                        role="tab"
                        aria-selected={activePageIdx === idx}
                        onClick={() => setActivePageIdx(idx)}
                        className={`px-2.5 py-1 rounded-[3px] font-nav text-[11.5px] font-semibold uppercase tracking-[0.05em] transition-colors ${
                          activePageIdx === idx
                            ? 'bg-[#E31837] text-white'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/25 bg-white/10 px-2.5 py-1 font-nav text-[11.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-white hover:text-[#181C21]"
                >
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            {/* Full Certificate Image Stage */}
            {currentPage && (
              <div className="bg-[#F3F5F7] p-3 sm:p-5">
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={`Zoom ${currentPage.alt}`}
                  className="block w-full overflow-hidden rounded-[4px] border border-[#DCE1E7] bg-white shadow-sm cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                >
                  <img
                    src={currentPage.src}
                    alt={currentPage.alt}
                    className="w-full h-auto object-contain block"
                  />
                </button>
              </div>
            )}

            {/* Card Footer */}
            <div className="px-4 sm:px-5 py-3 bg-[#FAFBFC] border-t border-[#E5E8EC] flex flex-wrap items-center justify-between gap-2 font-body text-[12.5px] text-[#525A65]">
              <span>Click the certificate to zoom in for fine print details.</span>
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E31837] hover:underline"
              >
                Open Original PDF →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && currentPage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} zoomed view`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-[960px] w-full rounded-[6px] bg-white shadow-2xl overflow-hidden my-auto"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#181C21] text-white">
              <span className="font-nav text-[12.5px] font-semibold uppercase tracking-[0.06em]">
                {cert.title} — {currentPage.label}
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="rounded-[4px] bg-white/10 px-3 py-1 font-nav text-[12px] font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#E31837] transition-colors"
              >
                Close (Esc)
              </button>
            </div>
            <div className="max-h-[82vh] overflow-y-auto bg-[#F3F5F7] p-3 sm:p-4">
              <img
                src={currentPage.src}
                alt={currentPage.alt}
                className="w-full h-auto object-contain rounded-[4px] bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Shared Global CTA Section */}
      <CTASection />
    </main>
  );
}
