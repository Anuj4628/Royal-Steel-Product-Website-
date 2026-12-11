import { useState } from 'react';
import { navigateTo } from '../../utils/router';
import { getMaterialSeoUrl } from '../../utils/seoRoutes';

/**
 * Left-side Material Navigation Sidebar for Product Description pages.
 * Lists all verified materials belonging to the current product category,
 * highlights the active material in Royal Steel Red, and switches routes cleanly.
 */
export default function MaterialNavigationSidebar({ product, activeMaterialId }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeMaterial =
    product.materials.find((m) => m.id === activeMaterialId) || product.materials[0];

  const handleSelect = (event, materialId) => {
    event.preventDefault();
    setMobileOpen(false);
    navigateTo(getMaterialSeoUrl(product.slug, materialId));
  };

  return (
    <aside
      aria-label="Material navigation"
      className="w-full lg:sticky lg:top-[128px] lg:max-h-[calc(100vh-144px)] lg:overflow-y-auto rounded-[6px] bg-[#F7F8FA] border border-[#DFE3E8] border-t-[4px] border-t-[#181C21] shadow-[0_12px_28px_-14px_rgba(17,17,17,0.12)]"
    >
      {/* Sidebar Header */}
      <div className="px-4 sm:px-5 py-4 border-b border-[#E3E7EC] flex items-center justify-between gap-3 bg-white">
        <div>
          <h2 className="font-display font-extrabold text-[20px] sm:text-[21px] leading-none tracking-[0.04em] uppercase text-royal-black">
            SELECT MATERIAL
          </h2>
          <p className="mt-1 font-body text-[12.5px] font-medium text-[#5A636E]">
            {product.name} categories
          </p>
        </div>

        {/* Mobile/Tablet expandable control */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="sidebar-material-list"
          className="lg:hidden inline-flex items-center gap-2 rounded-[4px] bg-[#181C21] px-3 py-2 font-nav text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#E31837] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
        >
          <span className="max-w-[140px] truncate">
            {mobileOpen ? 'Close' : activeMaterial.name}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Material Links List */}
      <nav
        id="sidebar-material-list"
        aria-label={`${product.name} material navigation`}
        className={`${mobileOpen ? 'block' : 'hidden'} lg:block p-3`}
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
          {product.materials.map((material) => {
            const isActive = material.id === activeMaterialId;
            const href = getMaterialSeoUrl(product.slug, material.id);

            return (
              <li key={material.id}>
                <a
                  href={href}
                  onClick={(event) => handleSelect(event, material.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex items-center justify-between gap-2.5 rounded-[4px] px-3.5 py-2.5 font-nav text-[13px] leading-snug tracking-[0.015em] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                    isActive
                      ? 'bg-[#E31837] font-bold text-white shadow-[0_4px_12px_rgba(227,24,55,0.26)]'
                      : 'border border-[#E3E7EC] bg-white font-semibold text-[#23292F] hover:border-[#E31837]/50 hover:bg-[#FFF5F6] hover:text-[#E31837]'
                  }`}
                >
                  <span>
                    {material.name} {product.name}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                      isActive
                        ? 'text-white translate-x-0.5'
                        : 'text-[#8C95A0] group-hover:text-[#E31837] group-hover:translate-x-0.5'
                    }`}
                  >
                    <path
                      d="M5.5 3.5L10.5 8L5.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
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
  );
}
