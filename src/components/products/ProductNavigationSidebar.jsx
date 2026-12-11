import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getProductSidebarTree } from '../../data/productSidebarTree';
import { getNavigateEventName, navigateTo, parseRoute } from '../../utils/router';

function ChevronIcon({ direction = 'right', className = '' }) {
  const path =
    direction === 'left'
      ? 'M10 3.5L5.5 8L10 12.5'
      : direction === 'down'
        ? 'M4 6L8 10L12 6'
        : 'M6 3.5L10.5 8L6 12.5';
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Right-side Royal Steel Red product navigation sidebar with 3-level hierarchy:
 * Level 1: Product Category -> Level 2: Materials -> Level 3: Grades (first) + Types (when supported).
 * Desktop (lg+): Portal-rendered left-opening hover/keyboard flyout panels prevent clipping by sidebar scroll.
 * Mobile/Tablet (<lg): Accessible tap-to-expand nested accordions with separate label links and chevron toggles.
 */
export default function ProductNavigationSidebar({ activeSlug }) {
  const sidebarTree = getProductSidebarTree();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductSlug, setMobileProductSlug] = useState(null);
  const [mobileMaterialKey, setMobileMaterialKey] = useState(null);

  // Desktop flyout state
  const [openProductSlug, setOpenProductSlug] = useState(null);
  const [openMaterialId, setOpenMaterialId] = useState(null);
  const [l2Coords, setL2Coords] = useState(null);
  const [l3Coords, setL3Coords] = useState(null);

  // Current active route highlights for nested items
  const [currentRoute, setCurrentRoute] = useState(() => parseRoute());

  const asideRef = useRef(null);
  const l2PanelRef = useRef(null);
  const l3PanelRef = useRef(null);
  const closeTimerRef = useRef(null);

  const activeProduct =
    sidebarTree.find((item) => item.slug === activeSlug) || sidebarTree[1];

  const hoveredProduct =
    sidebarTree.find((item) => item.slug === openProductSlug) || null;
  const hoveredMaterial =
    hoveredProduct?.materials.find((m) => m.id === openMaterialId) || null;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeAllDesktopFlyouts = () => {
    clearCloseTimer();
    setOpenProductSlug(null);
    setOpenMaterialId(null);
    setL2Coords(null);
    setL3Coords(null);
  };

  const scheduleCloseDesktopFlyouts = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenProductSlug(null);
      setOpenMaterialId(null);
      setL2Coords(null);
      setL3Coords(null);
    }, 180);
  };

  // Sync active route highlights across SPA navigation
  useEffect(() => {
    const sync = () => {
      setCurrentRoute(parseRoute());
      closeAllDesktopFlyouts();
    };
    const navEvt = getNavigateEventName();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    window.addEventListener(navEvt, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      window.removeEventListener(navEvt, sync);
    };
  }, []);

  // Close flyouts on Escape, click outside, or desktop resize below lg
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeAllDesktopFlyouts();
        setMobileOpen(false);
      }
    };

    const onMouseDown = (event) => {
      const target = event.target;
      const insideAside = asideRef.current?.contains(target);
      const insideL2 = l2PanelRef.current?.contains(target);
      const insideL3 = l3PanelRef.current?.contains(target);
      if (!insideAside && !insideL2 && !insideL3) {
        closeAllDesktopFlyouts();
      }
    };

    const onResize = () => {
      closeAllDesktopFlyouts();
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('resize', onResize);

    return () => {
      clearCloseTimer();
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const positionLevel2 = (rowElement, slug) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (!asideRef.current || !rowElement) return;

    clearCloseTimer();
    const rowRect = rowElement.getBoundingClientRect();
    const asideRect = asideRef.current.getBoundingClientRect();
    const panelWidth = window.innerWidth >= 1280 ? 276 : 244;
    const gap = 6;
    const left = Math.max(16, asideRect.left - panelWidth - gap);
    const maxPanelHeight = Math.min(480, window.innerHeight - 138);
    const top = Math.max(
      120,
      Math.min(rowRect.top - 8, window.innerHeight - maxPanelHeight - 16)
    );

    if (openProductSlug !== slug) {
      setOpenMaterialId(null);
      setL3Coords(null);
    }

    setOpenProductSlug(slug);
    setL2Coords({
      left,
      top,
      width: panelWidth,
      maxHeight: Math.max(220, window.innerHeight - top - 16),
      bridgeWidth: Math.max(8, asideRect.left - (left + panelWidth) + 2),
    });
  };

  const positionLevel3 = (matElement, materialId) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (!l2PanelRef.current || !matElement) return;

    clearCloseTimer();
    const matRect = matElement.getBoundingClientRect();
    const l2Rect = l2PanelRef.current.getBoundingClientRect();
    const targetMat = hoveredProduct?.materials.find((m) => m.id === materialId);
    const hasTypes = (targetMat?.types?.length || 0) > 0;
    const isXl = window.innerWidth >= 1280;
    const panelWidth = hasTypes ? (isXl ? 540 : 452) : isXl ? 296 : 260;
    const gap = 6;
    const left = Math.max(12, l2Rect.left - panelWidth - gap);
    const maxPanelHeight = Math.min(520, window.innerHeight - 138);
    const top = Math.max(
      120,
      Math.min(matRect.top - 8, window.innerHeight - maxPanelHeight - 16)
    );

    setOpenMaterialId(materialId);
    setL3Coords({
      left,
      top,
      width: panelWidth,
      maxHeight: Math.max(240, window.innerHeight - top - 16),
      bridgeWidth: Math.max(8, l2Rect.left - (left + panelWidth) + 2),
    });
  };

  const handleNavigate = (event, href) => {
    event.preventDefault();
    closeAllDesktopFlyouts();
    setMobileOpen(false);
    navigateTo(href);
  };

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

  return (
    <aside
      ref={asideRef}
      aria-label="Product categories navigation"
      onScroll={closeAllDesktopFlyouts}
      className="w-full lg:sticky lg:top-[128px] lg:max-h-[calc(100vh-144px)] lg:overflow-y-auto rounded-[6px] bg-[#E31837] border-t-[4px] border-t-[#111111] shadow-[0_18px_38px_-14px_rgba(227,24,55,0.34)] text-white"
    >
      {/* Sidebar Header */}
      <div className="px-5 py-4 sm:py-5 border-b border-white/20 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-extrabold text-[22px] sm:text-[24px] leading-none tracking-[0.04em] uppercase text-white">
            EXPLORE PRODUCTS
          </h2>
          <p className="mt-1.5 font-body text-[13px] font-medium text-white/85">
            Browse our product range
          </p>
        </div>

        {/* Mobile/Tablet expandable switcher control */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="sidebar-product-list"
          className="lg:hidden inline-flex items-center gap-2 rounded-[4px] bg-white px-3.5 py-2 font-nav text-[12px] font-bold uppercase tracking-[0.05em] text-[#E31837] shadow-sm transition-colors duration-150 hover:bg-[#111111] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>{mobileOpen ? 'Close' : activeProduct.label}</span>
          <ChevronIcon
            direction="down"
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* DESKTOP (lg+): Level 1 Product List with Left-Opening Hover & Keyboard Flyouts */}
      <nav
        aria-label="All product categories"
        className="hidden lg:block p-3 xl:p-4"
        onMouseLeave={scheduleCloseDesktopFlyouts}
      >
        <ul className="space-y-1.5">
          {sidebarTree.map((item) => {
            const isActive = item.slug === activeSlug;
            const isExpanded = openProductSlug === item.slug;

            return (
              <li
                key={item.slug}
                onMouseEnter={(e) => positionLevel2(e.currentTarget, item.slug)}
                className={`group flex items-stretch rounded-[4px] transition-all duration-150 ${
                  isActive
                    ? 'bg-white text-[#E31837] shadow-[0_4px_12px_rgba(17,17,17,0.14)]'
                    : isExpanded
                      ? 'bg-white/20 border border-white/35 text-white'
                      : 'border border-white/10 bg-white/[0.04] text-white/95 hover:bg-white/15 hover:border-white/25 hover:text-white'
                }`}
              >
                <a
                  href={item.href}
                  onClick={(event) => handleNavigate(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex-1 min-w-0 flex items-center px-3.5 py-2.5 font-nav text-[13px] xl:text-[13.5px] uppercase tracking-[0.05em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white rounded-l-[4px] ${
                    isActive ? 'font-bold' : 'font-semibold'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                </a>

                <button
                  type="button"
                  aria-label={`Browse ${item.label} materials`}
                  aria-expanded={isExpanded}
                  onClick={(event) => {
                    const parentRow = event.currentTarget.parentElement;
                    if (isExpanded) {
                      closeAllDesktopFlyouts();
                    } else {
                      positionLevel2(parentRow, item.slug);
                    }
                  }}
                  className={`inline-flex items-center justify-center px-2.5 border-l transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white rounded-r-[4px] ${
                    isActive
                      ? 'border-[#E31837]/15 text-[#E31837] hover:bg-[#FFF5F6]'
                      : 'border-white/15 text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <ChevronIcon
                    direction="left"
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isExpanded ? '-translate-x-0.5' : ''
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* MOBILE / TABLET (<lg): Multi-Level Expandable Accordion Navigation */}
      <nav
        id="sidebar-product-list"
        aria-label="Mobile product navigation"
        className={`${mobileOpen ? 'block' : 'hidden'} lg:hidden max-h-[70vh] overflow-y-auto p-3 sm:p-4`}
      >
        <ul className="space-y-1.5">
          {sidebarTree.map((item) => {
            const isProductActive = item.slug === activeSlug;
            const isProductExpanded = mobileProductSlug === item.slug;

            return (
              <li
                key={item.slug}
                className="rounded-[4px] border border-white/15 bg-white/[0.05] overflow-hidden"
              >
                <div
                  className={`flex items-stretch ${
                    isProductActive ? 'bg-white text-[#E31837]' : 'text-white'
                  }`}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavigate(e, item.href)}
                    aria-current={isProductActive ? 'page' : undefined}
                    className="flex-1 min-w-0 flex items-center px-3.5 py-2.5 font-nav text-[13px] font-bold uppercase tracking-[0.04em]"
                  >
                    <span className="truncate">{item.label}</span>
                  </a>

                  <button
                    type="button"
                    aria-expanded={isProductExpanded}
                    aria-label={`${isProductExpanded ? 'Collapse' : 'Expand'} ${item.label} materials`}
                    onClick={() => {
                      setMobileProductSlug((prev) =>
                        prev === item.slug ? null : item.slug
                      );
                      setMobileMaterialKey(null);
                    }}
                    className={`px-3 border-l flex items-center justify-center ${
                      isProductActive
                        ? 'border-[#E31837]/15 text-[#E31837]'
                        : 'border-white/15 text-white'
                    }`}
                  >
                    <ChevronIcon
                      direction="down"
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isProductExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Mobile Level 2: Materials for this Product */}
                {isProductExpanded && (
                  <div className="bg-white text-royal-black p-2 border-t border-white/20">
                    <ul className="space-y-1">
                      {item.materials.map((mat) => {
                        const matKey = `${item.slug}:${mat.id}`;
                        const isMatExpanded = mobileMaterialKey === matKey;
                        const isMatActive =
                          currentRoute.slug === item.slug &&
                          currentRoute.materialSlug === mat.id;

                        return (
                          <li
                            key={mat.id}
                            className="rounded-[4px] border border-[#E6EAEF] bg-[#FAFBFD] overflow-hidden"
                          >
                            <div
                              className={`flex items-stretch ${
                                isMatActive
                                  ? 'bg-[#FFF5F6] text-[#E31837]'
                                  : 'text-[#23292F]'
                              }`}
                            >
                              <a
                                href={mat.href}
                                onClick={(e) => handleNavigate(e, mat.href)}
                                className="flex-1 px-3 py-2 font-nav text-[12.5px] font-semibold leading-snug"
                              >
                                {mat.name}
                              </a>

                              <button
                                type="button"
                                aria-expanded={isMatExpanded}
                                aria-label={`${isMatExpanded ? 'Hide' : 'Show'} ${mat.name} grades and types`}
                                onClick={() =>
                                  setMobileMaterialKey((prev) =>
                                    prev === matKey ? null : matKey
                                  )
                                }
                                className="px-3 border-l border-[#E6EAEF] text-[#555E68] flex items-center justify-center"
                              >
                                <ChevronIcon
                                  direction="down"
                                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                    isMatExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            </div>

                            {/* Mobile Level 3: Side-by-side on sm+ tablets (Grades Left, Types Right), stacked on narrow phones */}
                            {isMatExpanded && (
                              <div
                                className={`bg-white border-t border-[#E6EAEF] px-3 py-2.5 grid grid-cols-1 gap-3 ${
                                  mat.types.length > 0 ? 'sm:grid-cols-2' : ''
                                }`}
                              >
                                {mat.grades.length > 0 && (
                                  <div>
                                    <div className="font-nav text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E31837] mb-1.5">
                                      GRADES
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                      {mat.grades.map((g) => (
                                        <a
                                          key={g.slug}
                                          href={g.href}
                                          onClick={(e) => handleNavigate(e, g.href)}
                                          className="rounded-[3px] border border-[#DCE1E7] bg-[#FAFBFD] px-2.5 py-1 font-nav text-[11.5px] font-semibold text-royal-black hover:border-[#E31837] hover:text-[#E31837]"
                                        >
                                          {g.label}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {mat.types.length > 0 && (
                                  <div className="pt-2 border-t border-[#EAEEF2] sm:pt-0 sm:border-t-0 sm:border-l sm:pl-3">
                                    <div className="font-nav text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#374049] mb-1.5">
                                      TYPES
                                    </div>
                                    <ul className="space-y-1">
                                      {mat.types.map((t) => (
                                        <li key={t.slug}>
                                          <a
                                            href={t.href}
                                            onClick={(e) => handleNavigate(e, t.href)}
                                            className="block rounded-[3px] px-2 py-1 font-nav text-[12px] font-semibold text-[#23292F] hover:bg-[#FFF5F6] hover:text-[#E31837]"
                                          >
                                            {t.name}
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* DESKTOP PORTAL LEVEL 2: Materials Flyout */}
      {isDesktop &&
        hoveredProduct &&
        l2Coords &&
        createPortal(
          <div
            ref={l2PanelRef}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleCloseDesktopFlyouts}
            style={{
              position: 'fixed',
              top: `${l2Coords.top}px`,
              left: `${l2Coords.left}px`,
              width: `${l2Coords.width}px`,
              zIndex: 65,
            }}
          >
            {/* Invisible hover bridge spanning gap between right sidebar and Level 2 flyout */}
            <div
              aria-hidden="true"
              style={{ width: `${l2Coords.bridgeWidth + 4}px` }}
              className="absolute top-0 bottom-0 -right-2.5"
            />

            <div
              style={{ maxHeight: `${l2Coords.maxHeight}px` }}
              className="overflow-y-auto rounded-[6px] bg-white border border-[#DFE3E8] border-t-[3px] border-t-[#E31837] shadow-[0_22px_48px_-12px_rgba(17,17,17,0.24)]"
            >
              <div className="sticky top-0 z-10 bg-[#FAFBFD] border-b border-[#EAEEF2] px-4 py-2.5">
                <span className="block font-nav text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E31837]">
                  {hoveredProduct.label}
                </span>
                <span className="font-body text-[12px] font-semibold text-[#23292F]">
                  Select Material
                </span>
              </div>

              <ul className="divide-y divide-[#F1F3F5] p-2">
                {hoveredProduct.materials.map((mat) => {
                  const isHoveredMat = openMaterialId === mat.id;
                  const isActiveMat =
                    currentRoute.slug === hoveredProduct.slug &&
                    currentRoute.materialSlug === mat.id;

                  return (
                    <li
                      key={mat.id}
                      onMouseEnter={(e) => positionLevel3(e.currentTarget, mat.id)}
                      className={`flex items-stretch rounded-[4px] transition-colors ${
                        isActiveMat
                          ? 'bg-[#FFF5F6] text-[#E31837]'
                          : isHoveredMat
                            ? 'bg-[#F4F6F9] text-[#E31837]'
                            : 'text-[#23292F] hover:bg-[#FFF5F6] hover:text-[#E31837]'
                      }`}
                    >
                      <a
                        href={mat.href}
                        onClick={(e) => handleNavigate(e, mat.href)}
                        className="flex-1 px-3 py-2.5 font-nav text-[12.5px] font-semibold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E31837] rounded-l-[4px]"
                      >
                        {mat.name}
                      </a>

                      <button
                        type="button"
                        aria-label={`View grades and types for ${mat.name} ${hoveredProduct.label}`}
                        aria-expanded={isHoveredMat}
                        onClick={(e) => {
                          const row = e.currentTarget.parentElement;
                          if (isHoveredMat) {
                            setOpenMaterialId(null);
                            setL3Coords(null);
                          } else {
                            positionLevel3(row, mat.id);
                          }
                        }}
                        className="px-2.5 border-l border-[#EAEEF2] inline-flex items-center justify-center text-[#7E8792] hover:text-[#E31837] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E31837] rounded-r-[4px]"
                      >
                        <ChevronIcon direction="left" className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>,
          document.body
        )}

      {/* DESKTOP PORTAL LEVEL 3: Grades First, Types Second (only when supported) */}
      {isDesktop &&
        hoveredProduct &&
        hoveredMaterial &&
        l3Coords &&
        (hoveredMaterial.grades.length > 0 || hoveredMaterial.types.length > 0) &&
        createPortal(
          <div
            ref={l3PanelRef}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleCloseDesktopFlyouts}
            style={{
              position: 'fixed',
              top: `${l3Coords.top}px`,
              left: `${l3Coords.left}px`,
              width: `${l3Coords.width}px`,
              zIndex: 66,
            }}
          >
            {/* Invisible hover bridge spanning gap between Level 2 and Level 3 flyout */}
            <div
              aria-hidden="true"
              style={{ width: `${l3Coords.bridgeWidth + 4}px` }}
              className="absolute top-0 bottom-0 -right-2.5"
            />

            <div className="overflow-hidden rounded-[6px] bg-white border border-[#DFE3E8] border-t-[3px] border-t-[#111111] shadow-[0_24px_52px_-12px_rgba(17,17,17,0.28)]">
              <div className="bg-[#FAFBFD] border-b border-[#EAEEF2] px-4 py-2.5">
                <span className="block font-nav text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E31837]">
                  {hoveredProduct.label}
                </span>
                <span className="font-body text-[12.5px] font-bold text-royal-black">
                  {hoveredMaterial.name}
                </span>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  hoveredMaterial.types.length > 0 ? 'lg:grid-cols-2 lg:divide-x lg:divide-[#EAEEF2]' : ''
                }`}
              >
                {/* LEFT SECTION: GRADES */}
                {hoveredMaterial.grades.length > 0 && (
                  <div
                    style={{ maxHeight: `${Math.max(180, l3Coords.maxHeight - 56)}px` }}
                    className="overflow-y-auto p-3.5"
                  >
                    <div className="flex items-center gap-2 pb-1.5 mb-2 border-b border-[#EAEEF2]">
                      <span aria-hidden="true" className="h-[2.5px] w-4 bg-[#E31837]" />
                      <h3 className="font-nav text-[11px] font-bold uppercase tracking-[0.14em] text-[#23292F]">
                        GRADES
                      </h3>
                    </div>

                    <ul className="space-y-1">
                      {hoveredMaterial.grades.map((gradeItem) => {
                        const isGradeActive =
                          currentRoute.page === 'grade-detail' &&
                          currentRoute.slug === hoveredProduct.slug &&
                          currentRoute.materialSlug === hoveredMaterial.id &&
                          currentRoute.gradeSlug === gradeItem.slug;

                        return (
                          <li key={gradeItem.slug}>
                            <a
                              href={gradeItem.href}
                              onClick={(e) => handleNavigate(e, gradeItem.href)}
                              aria-current={isGradeActive ? 'page' : undefined}
                              className={`flex items-center justify-between gap-2 rounded-[4px] px-2.5 py-1.5 font-nav text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                                isGradeActive
                                  ? 'bg-[#E31837] text-white'
                                  : 'text-[#23292F] hover:bg-[#FFF5F6] hover:text-[#E31837]'
                              }`}
                            >
                              <span>{gradeItem.label}</span>
                              <ChevronIcon
                                direction="right"
                                className={`h-3 w-3 shrink-0 ${
                                  isGradeActive ? 'text-white' : 'text-[#9AA3AE]'
                                }`}
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* RIGHT SECTION: TYPES (Strictly when product+material has supported types) */}
                {hoveredMaterial.types.length > 0 && (
                  <div
                    style={{ maxHeight: `${Math.max(180, l3Coords.maxHeight - 56)}px` }}
                    className="overflow-y-auto p-3.5"
                  >
                    <div className="flex items-center gap-2 pb-1.5 mb-2 border-b border-[#EAEEF2]">
                      <span aria-hidden="true" className="h-[2.5px] w-4 bg-[#181C21]" />
                      <h3 className="font-nav text-[11px] font-bold uppercase tracking-[0.14em] text-[#23292F]">
                        TYPES
                      </h3>
                    </div>

                    <ul className="space-y-1">
                      {hoveredMaterial.types.map((typeItem) => {
                        const isTypeActive =
                          currentRoute.page === 'type-detail' &&
                          currentRoute.slug === hoveredProduct.slug &&
                          currentRoute.materialSlug === hoveredMaterial.id &&
                          currentRoute.typeSlug === typeItem.slug;

                        return (
                          <li key={typeItem.slug}>
                            <a
                              href={typeItem.href}
                              onClick={(e) => handleNavigate(e, typeItem.href)}
                              aria-current={isTypeActive ? 'page' : undefined}
                              className={`flex items-center justify-between gap-2 rounded-[4px] px-2.5 py-1.5 font-nav text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] ${
                                isTypeActive
                                  ? 'bg-[#E31837] text-white'
                                  : 'text-[#23292F] hover:bg-[#FFF5F6] hover:text-[#E31837]'
                              }`}
                            >
                              <span>{typeItem.name}</span>
                              <ChevronIcon
                                direction="right"
                                className={`h-3 w-3 shrink-0 ${
                                  isTypeActive ? 'text-white' : 'text-[#9AA3AE]'
                                }`}
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </aside>
  );
}
