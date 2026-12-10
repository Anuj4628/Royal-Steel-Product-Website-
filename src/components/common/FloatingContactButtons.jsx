import { COMPANY_INFO } from '../../data/company';

/**
 * Globally mounted floating WhatsApp and Call action buttons pinned
 * to the bottom-right viewport corner across all pages and scroll positions.
 */
export default function FloatingContactButtons() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
    >
      {/* WhatsApp Direct Chat Button */}
      <a
        href={COMPANY_INFO.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with Royal Steel (${COMPANY_INFO.whatsapp.label})`}
        title={`WhatsApp: ${COMPANY_INFO.whatsapp.label}`}
        className="group relative inline-flex h-12 w-12 sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-[#25D366] text-white border-2 border-white shadow-[0_8px_20px_rgba(17,17,17,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden md:inline-block absolute right-[64px] whitespace-nowrap rounded-[4px] bg-[#181C21] px-3 py-1.5 font-body text-[12.5px] font-semibold text-white opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-md">
          WhatsApp Us
        </span>
        {/* Official WhatsApp SVG Glyph */}
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7">
          <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.304.604 4.55 1.751 6.53L3.11 28.89l6.517-1.61A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.62c-2.01 0-3.98-.54-5.697-1.563l-.408-.243-3.867.955.975-3.77-.266-.423A10.56 10.56 0 0 1 5.382 16c0-5.856 4.764-10.62 10.62-10.62 5.855 0 10.618 4.764 10.618 10.62 0 5.855-4.763 10.62-10.618 10.62Zm5.826-7.952c-.32-.16-1.89-.933-2.182-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.213-.374.24-.693.08-.32-.16-1.35-.497-2.572-1.586-.95-.847-1.592-1.893-1.778-2.213-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.372-.26-.624-.524-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.446 5.466 4.832.764.33 1.36.527 1.825.675.767.244 1.464.21 2.016.127.615-.092 1.89-.773 2.156-1.52.267-.746.267-1.386.187-1.52-.08-.133-.293-.213-.613-.373Z" />
        </svg>
      </a>

      {/* Direct Telephone Call Button */}
      <a
        href={COMPANY_INFO.phones[0].href}
        aria-label={`Call Royal Steel (${COMPANY_INFO.phones[0].label})`}
        title={`Call: ${COMPANY_INFO.phones[0].label}`}
        className="group relative inline-flex h-12 w-12 sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-[#181C21] text-white border-2 border-white shadow-[0_8px_20px_rgba(17,17,17,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-royal-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden md:inline-block absolute right-[64px] whitespace-nowrap rounded-[4px] bg-[#181C21] px-3 py-1.5 font-body text-[12.5px] font-semibold text-white opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-md">
          Call {COMPANY_INFO.phones[0].label}
        </span>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6">
          <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
        </svg>
      </a>
    </div>
  );
}
