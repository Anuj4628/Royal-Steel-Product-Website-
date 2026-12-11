import { navigateTo } from '../../utils/router';
import { getMaterialSeoUrl } from '../../utils/seoRoutes';

/**
 * Reusable Material Category Card for Royal Steel Product Material-Selection pages.
 * Renders a uniform studio media stage, material title, concise description, and Explore link
 * opening the dedicated material-specific Product Description Page.
 */
export default function MaterialCard({ material, productSlug }) {
  const targetPath = getMaterialSeoUrl(productSlug, material.id);

  const handleExplore = (event) => {
    event.preventDefault();
    navigateTo(targetPath);
  };

  return (
    <article
      data-material-card
      className="group relative flex flex-col overflow-hidden rounded-[6px] border border-[#DFE3E8] bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#E31837]/55 hover:shadow-[0_18px_36px_-14px_rgba(17,17,17,0.16)]"
    >
      {/* Top hairline brand accent bar revealing smoothly on hover */}
      <span
        aria-hidden="true"
        className="block h-[3px] w-full bg-[#ECEFF3] transition-colors duration-200 group-hover:bg-[#E31837]"
      />

      {/* Uniform studio image container */}
      <a
        href={targetPath}
        onClick={handleExplore}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EAEEF2] bg-white p-4 flex items-center justify-center"
      >
        <img
          src={material.image}
          alt={material.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </a>

      {/* Card Body & Explore CTA */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 bg-[#FAFBFC]">
        <h3 className="font-display font-bold text-[21px] sm:text-[23px] leading-[1.12] tracking-[0.012em] uppercase text-royal-black transition-colors duration-200 group-hover:text-[#E31837]">
          <a
            href={targetPath}
            onClick={handleExplore}
            className="focus-visible:outline-none focus-visible:underline"
          >
            {material.name}
          </a>
        </h3>

        <p className="mt-2.5 flex-1 font-body text-[14px] leading-[1.62] text-[#4A525D]">
          {material.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E6EAEF]">
          <a
            href={targetPath}
            onClick={handleExplore}
            className="inline-flex w-full items-center justify-between rounded-[4px] bg-[#181C21] px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#C80D25] group-hover:bg-[#E31837] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
          >
            <span>Explore Material</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            >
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
    </article>
  );
}
