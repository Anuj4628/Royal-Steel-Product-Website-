import { useEffect, useRef, useState } from 'react';
import royalSteelLogo from '../../assets/logos/royal-steel-logo.jpg';
import { COMPANY_INFO } from '../../data/company';
import {
  CERTIFICATE_DROPDOWN_ITEMS,
  MATERIAL_DROPDOWN_ITEMS,
  NAV_CTA,
  NAV_LINKS,
  PRODUCT_DROPDOWN_COLUMNS,
} from '../../data/navigation';
import { getNavigateEventName, navigateTo, parseRoute } from '../../utils/router';

function ArrowRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="1.75"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M3 5.5L10 10.75L17 5.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.2 3.5H7.2L8.7 7.2L6.8 8.4C7.7 10.3 9.2 11.8 11.1 12.7L12.3 10.8L16 12.3V15.3C16 16.1 15.3 16.8 14.5 16.8C8.4 16.4 3.6 11.6 3.2 5.5C3.2 4.4 3.6 3.5 4.2 3.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PRODUCT_PAGES = new Set(['product', 'product-detail', 'grade-detail', 'type-detail']);

function isProductRoutePage(page) {
  return PRODUCT_PAGES.has(page);
}

/**
 * Diagonal Split Primary Navbar for Royal Steel.
 * Left zone preserves a pure white background for the oversized original logo,
 * transitioning via a clean full-height angled edge into a Royal Steel Red
 * navigation zone housing white links and a contrasting white Get Quote CTA.
 */
export default function Navbar() {
  const [activeHref, setActiveHref] = useState(() => {
    const route = parseRoute();
    if (isProductRoutePage(route.page)) return '#product';
    if (route.page === 'material-landing') return '#material';
    if (route.page === 'quality') return '/quality/quality-assurance';
    if (route.page === 'certificate') return '/certificates/udyam-registration-certificate';
    if (route.page === 'contact') return '/contact';
    if (route.page === 'about') return '#about';
    return route.hash || NAV_LINKS[0].href;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [materialsOpen, setMaterialsOpen] = useState(false);
  const [qualityOpen, setQualityOpen] = useState(false);
  const [certificatesOpen, setCertificatesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileMaterialsOpen, setMobileMaterialsOpen] = useState(false);
  const [mobileQualityOpen, setMobileQualityOpen] = useState(false);
  const [mobileCertificatesOpen, setMobileCertificatesOpen] = useState(false);
  const headerRef = useRef(null);
  const productTriggerRef = useRef(null);
  const materialTriggerRef = useRef(null);
  const qualityTriggerRef = useRef(null);
  const certificateTriggerRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const materialOpenTimerRef = useRef(null);
  const materialCloseTimerRef = useRef(null);
  const qualityOpenTimerRef = useRef(null);
  const qualityCloseTimerRef = useRef(null);
  const certOpenTimerRef = useRef(null);
  const certCloseTimerRef = useRef(null);

  const clearHoverTimers = () => {
    [
      openTimerRef,
      closeTimerRef,
      materialOpenTimerRef,
      materialCloseTimerRef,
      qualityOpenTimerRef,
      qualityCloseTimerRef,
      certOpenTimerRef,
      certCloseTimerRef,
    ].forEach((ref) => {
      if (ref.current) {
        window.clearTimeout(ref.current);
        ref.current = null;
      }
    });
  };

  const handleProductsMouseEnter = () => {
    clearHoverTimers();
    setMaterialsOpen(false);
    setQualityOpen(false);
    setCertificatesOpen(false);
    setProductsOpen(true);
  };

  const handleProductsMouseLeave = () => {
    if (!closeTimerRef.current) {
      closeTimerRef.current = window.setTimeout(() => {
        setProductsOpen(false);
        closeTimerRef.current = null;
      }, 145);
    }
  };

  const handleMaterialsMouseEnter = () => {
    clearHoverTimers();
    setProductsOpen(false);
    setQualityOpen(false);
    setCertificatesOpen(false);
    setMaterialsOpen(true);
  };

  const handleMaterialsMouseLeave = () => {
    if (!materialCloseTimerRef.current) {
      materialCloseTimerRef.current = window.setTimeout(() => {
        setMaterialsOpen(false);
        materialCloseTimerRef.current = null;
      }, 145);
    }
  };

  const handleQualityMouseEnter = () => {
    clearHoverTimers();
    setProductsOpen(false);
    setMaterialsOpen(false);
    setCertificatesOpen(false);
    setQualityOpen(true);
  };

  const handleQualityMouseLeave = () => {
    if (!qualityCloseTimerRef.current) {
      qualityCloseTimerRef.current = window.setTimeout(() => {
        setQualityOpen(false);
        qualityCloseTimerRef.current = null;
      }, 145);
    }
  };

  const handleCertificatesMouseEnter = () => {
    clearHoverTimers();
    setProductsOpen(false);
    setMaterialsOpen(false);
    setQualityOpen(false);
    setCertificatesOpen(true);
  };

  const handleCertificatesMouseLeave = () => {
    if (!certCloseTimerRef.current) {
      certCloseTimerRef.current = window.setTimeout(() => {
        setCertificatesOpen(false);
        certCloseTimerRef.current = null;
      }, 145);
    }
  };

  const closeProductsImmediately = () => {
    clearHoverTimers();
    setProductsOpen(false);
    setMaterialsOpen(false);
    setQualityOpen(false);
    setCertificatesOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        const wasProductsOpen = productsOpen;
        const wasMaterialsOpen = materialsOpen;
        const wasQualityOpen = qualityOpen;
        const wasCertOpen = certificatesOpen;
        closeProductsImmediately();
        setMobileMenuOpen(false);
        setMobileProductsOpen(false);
        setMobileMaterialsOpen(false);
        setMobileQualityOpen(false);
        setMobileCertificatesOpen(false);
        if (wasProductsOpen) {
          productTriggerRef.current?.focus();
        } else if (wasMaterialsOpen) {
          materialTriggerRef.current?.focus();
        } else if (wasQualityOpen) {
          qualityTriggerRef.current?.focus();
        } else if (wasCertOpen) {
          certificateTriggerRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeProductsImmediately();
        setMobileMenuOpen(false);
        setMobileProductsOpen(false);
        setMobileMaterialsOpen(false);
        setMobileQualityOpen(false);
        setMobileCertificatesOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setMobileProductsOpen(false);
        setMobileMaterialsOpen(false);
        setMobileQualityOpen(false);
        setMobileCertificatesOpen(false);
      } else {
        closeProductsImmediately();
      }
    };

    const syncActiveHref = () => {
      const route = parseRoute();
      if (isProductRoutePage(route.page)) {
        setActiveHref('#product');
      } else if (route.page === 'material-landing') {
        setActiveHref('#material');
      } else if (route.page === 'quality') {
        setActiveHref('/quality/quality-assurance');
      } else if (route.page === 'certificate') {
        setActiveHref('/certificates/udyam-registration-certificate');
      } else if (route.page === 'contact') {
        setActiveHref('/contact');
      } else if (route.page === 'about') {
        setActiveHref('#about');
      } else if (route.hash) {
        setActiveHref(route.hash);
      } else {
        setActiveHref(NAV_LINKS[0].href);
      }
    };

    const navEvent = getNavigateEventName();
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    window.addEventListener('popstate', syncActiveHref);
    window.addEventListener('hashchange', syncActiveHref);
    window.addEventListener(navEvent, syncActiveHref);

    return () => {
      clearHoverTimers();
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('popstate', syncActiveHref);
      window.removeEventListener('hashchange', syncActiveHref);
      window.removeEventListener(navEvent, syncActiveHref);
    };
  }, [productsOpen, materialsOpen, qualityOpen, certificatesOpen]);

  const handleLinkSelect = (href, event) => {
    if (event) {
      event.preventDefault();
    }

    closeProductsImmediately();
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
    setMobileMaterialsOpen(false);
    setMobileQualityOpen(false);
    setMobileCertificatesOpen(false);

    if (href.startsWith('/products/')) {
      setActiveHref('#product');
      navigateTo(href);
      return;
    }

    if (href.startsWith('/materials/')) {
      setActiveHref('#material');
      navigateTo(href);
      return;
    }

    if (href.startsWith('/quality')) {
      setActiveHref('/quality/quality-assurance');
      navigateTo(href);
      return;
    }

    if (href.startsWith('/certificates')) {
      setActiveHref('/certificates/udyam-registration-certificate');
      navigateTo(href);
      return;
    }

    if (href === '/contact' || href.startsWith('/contact#')) {
      setActiveHref('/contact');
      navigateTo(href);
      return;
    }

    setActiveHref(href);

    if (href === '#get-quote' || href === '#contact') {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigateTo(href === '#home' ? '/' : `/${href}`);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white border-b-[3px] border-b-[#E31837] shadow-[0_2px_10px_rgba(17,17,17,0.06)]"
    >
      {/* Slim Top Contact Information Bar */}
      <div className="w-full bg-[#111111] border-b border-white/10 text-white">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-4 xl:px-7 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1 font-body text-[12px] sm:text-[13px] font-medium">
            {COMPANY_INFO.emails.map((email) => (
              <a
                key={email.label}
                href={email.href}
                className="inline-flex items-center gap-1.5 text-white/95 transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
              >
                <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#E31837]" />
                <span>{email.label}</span>
              </a>
            ))}

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-3.5 w-[1px] bg-white/20"
            />

            {COMPANY_INFO.phones.map((phone) => (
              <a
                key={phone.label}
                href={phone.href}
                className="inline-flex items-center gap-1.5 text-white/95 transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
              >
                <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-[#E31837]" />
                <span>{phone.label}</span>
              </a>
            ))}
          </div>

          <span className="hidden md:inline-block font-nav text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
            {COMPANY_INFO.tagline}
          </span>
        </div>
      </div>

      {/* Navbar container (no overflow-x-clip here so desktop dropdowns are never clipped) */}
      <div className="relative w-full">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-4 xl:px-7">
          <div className="flex h-[80px] sm:h-[88px] lg:h-[96px] xl:h-[106px] desktop:h-[112px] items-center">
            {/* LEFT SECTION: Pure White Logo Area */}
            <div className="relative z-10 shrink-0 h-full flex items-center bg-white pr-2 sm:pr-4">
              <a
                href="#home"
                onClick={(event) => handleLinkSelect('#home', event)}
                aria-label="Royal Steel — Home"
                className="shrink-0 h-full w-[230px] min-[400px]:w-[280px] sm:w-[325px] lg:w-[280px] xl:w-[380px] desktop:w-[430px] overflow-hidden inline-flex items-center justify-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-inset"
              >
                <img
                  src={royalSteelLogo}
                  alt="Royal Steel — An ISO 9001:2015 Certified Company"
                  className="rs-logo-crisp h-[78px] min-[400px]:h-[94px] sm:h-[108px] lg:h-[96px] xl:h-[128px] desktop:h-[144px] w-auto max-w-none object-contain select-none"
                />
              </a>
            </div>

            {/* RIGHT SECTION: Diagonal-Split Royal Steel Red Navigation & CTA Area */}
            <div className="relative z-10 flex-1 h-full flex items-center justify-end lg:justify-between pl-7 sm:pl-10 lg:pl-12 xl:pl-14 desktop:pl-16">
              {/* Full-height diagonal red background extending to the extreme right edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 -right-[50vw] overflow-x-clip -z-10"
              >
                <div className="rs-navbar-red-split h-full w-full bg-royal-red" />
              </div>

              {/* Desktop Navigation Links */}
              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center justify-center flex-1 h-full"
              >
                <ul className="flex items-center lg:gap-0.5 xl:gap-1 desktop:gap-1.5 h-full">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeHref === item.href;

                    if (item.hasProductsDropdown) {
                      return (
                        <li
                          key={item.href}
                          className="relative h-full flex items-center"
                          onMouseEnter={handleProductsMouseEnter}
                          onMouseLeave={handleProductsMouseLeave}
                          onFocus={() => setProductsOpen(true)}
                          onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                              setProductsOpen(false);
                            }
                          }}
                        >
                          <a
                            ref={productTriggerRef}
                            href={item.href}
                            aria-haspopup="true"
                            aria-expanded={productsOpen}
                            aria-controls="products-mega-dropdown"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(event) => {
                              if (!productsOpen) {
                                event.preventDefault();
                                setProductsOpen(true);
                                return;
                              }
                              handleLinkSelect(item.href, event);
                            }}
                            className={`group relative h-full inline-flex items-center font-nav font-semibold lg:text-[15.5px] xl:text-[18px] desktop:text-[19px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                              isActive || productsOpen ? 'text-white' : 'text-white/95 hover:text-white'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1 rounded-[4px] lg:px-[5px] xl:px-1.5 desktop:px-2 py-1.5 transition-colors duration-200 ${
                                isActive
                                  ? 'bg-white/[0.16]'
                                  : productsOpen
                                    ? 'bg-white/10'
                                    : 'group-hover:bg-white/10 group-focus-visible:bg-white/10'
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronDownIcon
                                className={`h-3.5 w-3.5 opacity-90 transition-transform duration-200 ${
                                  productsOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>

                            {/* Clean White Active / Hover Bottom Indicator */}
                            <span
                              aria-hidden="true"
                              className={`rs-nav-indicator absolute bottom-0 left-1 right-1 h-[3.5px] bg-white transition-all duration-200 ease-out origin-center ${
                                isActive
                                  ? 'scale-x-100 opacity-100'
                                  : productsOpen
                                    ? 'scale-x-100 opacity-90'
                                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90 group-focus-visible:scale-x-100 group-focus-visible:opacity-90'
                              }`}
                            />
                          </a>

                          {/* Two-Column Products Mega Dropdown (Desktop & Landscape Tablet) */}
                          <div
                            id="products-mega-dropdown"
                            aria-label="Product categories"
                            aria-hidden={!productsOpen}
                            className={`absolute left-1/2 -translate-x-1/2 top-full pt-[9px] z-50 transition-all duration-200 ease-out origin-top motion-reduce:transition-none motion-reduce:transform-none ${
                              productsOpen
                                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                                : 'opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible'
                            }`}
                          >
                            <div className="w-[540px] xl:w-[590px] max-w-[calc(100vw-2rem)] rounded-[6px] bg-[#E31837] border border-[#B90B21] border-t-[3px] border-t-white shadow-[0_20px_44px_-12px_rgba(17,17,17,0.32),0_4px_12px_-4px_rgba(17,17,17,0.16)] overflow-hidden">
                              <div className="p-4 xl:p-5 grid grid-cols-2">
                                {PRODUCT_DROPDOWN_COLUMNS.map((column, colIdx) => (
                                  <ul
                                    key={colIdx}
                                    className={`divide-y divide-white/15 ${
                                      colIdx === 0
                                        ? 'pr-4 xl:pr-5'
                                        : 'border-l border-white/20 pl-4 xl:pl-5'
                                    }`}
                                  >
                                    {column.map((product) => (
                                      <li key={product.label}>
                                        <a
                                          href={product.href}
                                          tabIndex={productsOpen ? 0 : -1}
                                          onClick={(event) => handleLinkSelect(product.href, event)}
                                          className="group/prod flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] xl:text-[13.5px] uppercase tracking-[0.06em] text-white/95 whitespace-nowrap transition-all duration-150 ease-out hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837] focus-visible:border-l-white"
                                        >
                                          <span className="transition-transform duration-150 ease-out group-hover/prod:translate-x-[3px] group-focus-visible/prod:translate-x-[3px]">
                                            {product.label}
                                          </span>
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                ))}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    }

                    if (item.hasMaterialsDropdown) {
                      return (
                        <li
                          key={item.href}
                          className="relative h-full flex items-center"
                          onMouseEnter={handleMaterialsMouseEnter}
                          onMouseLeave={handleMaterialsMouseLeave}
                          onFocus={() => setMaterialsOpen(true)}
                          onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                              setMaterialsOpen(false);
                            }
                          }}
                        >
                          <a
                            ref={materialTriggerRef}
                            href={item.href}
                            aria-haspopup="true"
                            aria-expanded={materialsOpen}
                            aria-controls="materials-mega-dropdown"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(event) => {
                              if (!materialsOpen) {
                                event.preventDefault();
                                setMaterialsOpen(true);
                                return;
                              }
                              handleLinkSelect(item.href, event);
                            }}
                            className={`group relative h-full inline-flex items-center font-nav font-semibold lg:text-[15.5px] xl:text-[18px] desktop:text-[19px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                              isActive || materialsOpen ? 'text-white' : 'text-white/95 hover:text-white'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1 rounded-[4px] lg:px-[5px] xl:px-1.5 desktop:px-2 py-1.5 transition-colors duration-200 ${
                                isActive
                                  ? 'bg-white/[0.16]'
                                  : materialsOpen
                                    ? 'bg-white/10'
                                    : 'group-hover:bg-white/10 group-focus-visible:bg-white/10'
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronDownIcon
                                className={`h-3.5 w-3.5 opacity-90 transition-transform duration-200 ${
                                  materialsOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>

                            {/* Clean White Active / Hover Bottom Indicator */}
                            <span
                              aria-hidden="true"
                              className={`rs-nav-indicator absolute bottom-0 left-1 right-1 h-[3.5px] bg-white transition-all duration-200 ease-out origin-center ${
                                isActive
                                  ? 'scale-x-100 opacity-100'
                                  : materialsOpen
                                    ? 'scale-x-100 opacity-90'
                                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90 group-focus-visible:scale-x-100 group-focus-visible:opacity-90'
                              }`}
                            />
                          </a>

                          {/* Material Categories Dropdown (Desktop & Landscape Tablet) */}
                          <div
                            id="materials-mega-dropdown"
                            aria-label="Material categories"
                            aria-hidden={!materialsOpen}
                            className={`absolute left-1/2 -translate-x-1/2 top-full pt-[9px] z-50 transition-all duration-200 ease-out origin-top motion-reduce:transition-none motion-reduce:transform-none ${
                              materialsOpen
                                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                                : 'opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible'
                            }`}
                          >
                            <div className="w-[340px] xl:w-[375px] max-w-[calc(100vw-2rem)] rounded-[6px] bg-[#E31837] border border-[#B90B21] border-t-[3px] border-t-white shadow-[0_20px_44px_-12px_rgba(17,17,17,0.32),0_4px_12px_-4px_rgba(17,17,17,0.16)] overflow-hidden">
                              <div className="p-3.5 xl:p-4">
                                <ul className="divide-y divide-white/15">
                                  {MATERIAL_DROPDOWN_ITEMS.map((material) => (
                                    <li key={material.slug}>
                                      <a
                                        href={material.href}
                                        tabIndex={materialsOpen ? 0 : -1}
                                        onClick={(event) => handleLinkSelect(material.href, event)}
                                        className="group/mat flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] xl:text-[13.5px] tracking-[0.02em] text-white/95 whitespace-nowrap transition-all duration-150 ease-out hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837] focus-visible:border-l-white"
                                      >
                                        <span className="transition-transform duration-150 ease-out group-hover/mat:translate-x-[3px] group-focus-visible/mat:translate-x-[3px]">
                                          {material.label}
                                        </span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    }

                    if (item.hasQualityDropdown) {
                      return (
                        <li
                          key={item.href}
                          className="relative h-full flex items-center"
                          onMouseEnter={handleQualityMouseEnter}
                          onMouseLeave={handleQualityMouseLeave}
                          onFocus={() => setQualityOpen(true)}
                          onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                              setQualityOpen(false);
                            }
                          }}
                        >
                          <a
                            ref={qualityTriggerRef}
                            href={item.href}
                            aria-haspopup="true"
                            aria-expanded={qualityOpen}
                            aria-controls="quality-dropdown"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(event) => handleLinkSelect(item.href, event)}
                            className={`group relative h-full inline-flex items-center font-nav font-semibold lg:text-[15.5px] xl:text-[18px] desktop:text-[19px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                              isActive || qualityOpen ? 'text-white' : 'text-white/95 hover:text-white'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1 rounded-[4px] lg:px-[5px] xl:px-1.5 desktop:px-2 py-1.5 transition-colors duration-200 ${
                                isActive
                                  ? 'bg-white/[0.16]'
                                  : qualityOpen
                                    ? 'bg-white/10'
                                    : 'group-hover:bg-white/10 group-focus-visible:bg-white/10'
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronDownIcon
                                className={`h-3.5 w-3.5 opacity-90 transition-transform duration-200 ${
                                  qualityOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                            <span
                              aria-hidden="true"
                              className={`rs-nav-indicator absolute bottom-0 left-1 right-1 h-[3.5px] bg-white transition-all duration-200 ease-out origin-center ${
                                isActive
                                  ? 'scale-x-100 opacity-100'
                                  : qualityOpen
                                    ? 'scale-x-100 opacity-90'
                                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90 group-focus-visible:scale-x-100 group-focus-visible:opacity-90'
                              }`}
                            />
                          </a>

                          <div
                            id="quality-dropdown"
                            aria-label="Quality pages"
                            aria-hidden={!qualityOpen}
                            className={`absolute left-1/2 -translate-x-1/2 top-full pt-[9px] z-50 transition-all duration-200 ease-out origin-top motion-reduce:transition-none motion-reduce:transform-none ${
                              qualityOpen
                                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                                : 'opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible'
                            }`}
                          >
                            <div className="w-[340px] xl:w-[370px] max-w-[calc(100vw-2rem)] rounded-[6px] bg-white border border-[#E2E6EA] border-t-[3px] border-t-[#E31837] shadow-[0_20px_44px_-12px_rgba(17,17,17,0.18),0_4px_12px_-4px_rgba(17,17,17,0.06)] overflow-hidden">
                              <div className="p-3.5 xl:p-4">
                                <ul className="divide-y divide-[#F1F3F5]">
                                  {QUALITY_DROPDOWN_ITEMS.map((qItem) => (
                                    <li key={qItem.slug}>
                                      <a
                                        href={qItem.href}
                                        tabIndex={qualityOpen ? 0 : -1}
                                        onClick={(event) => handleLinkSelect(qItem.href, event)}
                                        className="group/qual flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] xl:text-[13.5px] tracking-[0.02em] text-[#23292F] whitespace-nowrap transition-all duration-150 ease-out hover:bg-[#FFF5F6] hover:text-[#E31837] hover:border-l-[#E31837] focus-visible:outline-none focus-visible:bg-[#FFF5F6] focus-visible:text-[#E31837] focus-visible:border-l-[#E31837]"
                                      >
                                        <span className="transition-transform duration-150 ease-out group-hover/qual:translate-x-[3px] group-focus-visible/qual:translate-x-[3px]">
                                          {qItem.label}
                                        </span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    }

                    if (item.hasCertificatesDropdown) {
                      return (
                        <li
                          key={item.href}
                          className="relative h-full flex items-center"
                          onMouseEnter={handleCertificatesMouseEnter}
                          onMouseLeave={handleCertificatesMouseLeave}
                          onFocus={() => setCertificatesOpen(true)}
                          onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                              setCertificatesOpen(false);
                            }
                          }}
                        >
                          <a
                            ref={certificateTriggerRef}
                            href={item.href}
                            aria-haspopup="true"
                            aria-expanded={certificatesOpen}
                            aria-controls="certificates-dropdown"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(event) => handleLinkSelect(item.href, event)}
                            className={`group relative h-full inline-flex items-center font-nav font-semibold lg:text-[15.5px] xl:text-[18px] desktop:text-[19px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                              isActive || certificatesOpen ? 'text-white' : 'text-white/95 hover:text-white'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1 rounded-[4px] lg:px-[5px] xl:px-1.5 desktop:px-2 py-1.5 transition-colors duration-200 ${
                                isActive
                                  ? 'bg-white/[0.16]'
                                  : certificatesOpen
                                    ? 'bg-white/10'
                                    : 'group-hover:bg-white/10 group-focus-visible:bg-white/10'
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronDownIcon
                                className={`h-3.5 w-3.5 opacity-90 transition-transform duration-200 ${
                                  certificatesOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                            <span
                              aria-hidden="true"
                              className={`rs-nav-indicator absolute bottom-0 left-1 right-1 h-[3.5px] bg-white transition-all duration-200 ease-out origin-center ${
                                isActive
                                  ? 'scale-x-100 opacity-100'
                                  : certificatesOpen
                                    ? 'scale-x-100 opacity-90'
                                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90 group-focus-visible:scale-x-100 group-focus-visible:opacity-90'
                              }`}
                            />
                          </a>

                          <div
                            id="certificates-dropdown"
                            aria-label="Certificates"
                            aria-hidden={!certificatesOpen}
                            className={`absolute left-1/2 -translate-x-1/2 top-full pt-[9px] z-50 transition-all duration-200 ease-out origin-top motion-reduce:transition-none motion-reduce:transform-none ${
                              certificatesOpen
                                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                                : 'opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible'
                            }`}
                          >
                            <div className="w-[310px] xl:w-[340px] max-w-[calc(100vw-2rem)] rounded-[6px] bg-[#E31837] border border-[#B90B21] border-t-[3px] border-t-white shadow-[0_20px_44px_-12px_rgba(17,17,17,0.32),0_4px_12px_-4px_rgba(17,17,17,0.16)] overflow-hidden">
                              <div className="p-3.5 xl:p-4">
                                <ul className="divide-y divide-white/15">
                                  {CERTIFICATE_DROPDOWN_ITEMS.map((cert) => (
                                    <li key={cert.slug}>
                                      <a
                                        href={cert.href}
                                        tabIndex={certificatesOpen ? 0 : -1}
                                        onClick={(event) => handleLinkSelect(cert.href, event)}
                                        className="group/cert flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] xl:text-[13.5px] tracking-[0.02em] text-white/95 whitespace-nowrap transition-all duration-150 ease-out hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837] focus-visible:border-l-white"
                                      >
                                        <span className="transition-transform duration-150 ease-out group-hover/cert:translate-x-[3px] group-focus-visible/cert:translate-x-[3px]">
                                          {cert.label}
                                        </span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    }

                    return (
                      <li key={item.href} className="h-full flex items-center">
                        <a
                          href={item.href}
                          onClick={(event) => handleLinkSelect(item.href, event)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group relative h-full inline-flex items-center font-nav font-semibold lg:text-[15.5px] xl:text-[18px] desktop:text-[19px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                            isActive ? 'text-white' : 'text-white/95 hover:text-white'
                          }`}
                        >
                          <span
                            className={`inline-flex items-center rounded-[4px] lg:px-[5px] xl:px-1.5 desktop:px-2 py-1.5 transition-colors duration-200 ${
                              isActive
                                ? 'bg-white/[0.16]'
                                : 'group-hover:bg-white/10 group-focus-visible:bg-white/10'
                            }`}
                          >
                            {item.label}
                          </span>

                          {/* Clean White Active / Hover Bottom Indicator */}
                          <span
                            aria-hidden="true"
                            className={`rs-nav-indicator absolute bottom-0 left-1 right-1 h-[3.5px] bg-white transition-all duration-200 ease-out origin-center ${
                              isActive
                                ? 'scale-x-100 opacity-100'
                                : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-90 group-focus-visible:scale-x-100 group-focus-visible:opacity-90'
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Right: White Get Quote CTA & Tablet/Mobile Hamburger */}
              <div className="flex items-center gap-3 sm:gap-4 shrink-0 lg:ml-3 xl:ml-4">
                <a
                  href={NAV_CTA.href}
                  onClick={(event) => handleLinkSelect(NAV_CTA.href, event)}
                  className="hidden md:inline-flex items-center gap-2.5 rounded-[4px] bg-white border-b-[3px] border-b-[#D5DCE2] md:px-5 md:py-2.5 lg:px-4 lg:py-2.5 xl:px-6 xl:py-3 desktop:px-7 desktop:py-3 md:text-[15.5px] lg:text-[15.5px] xl:text-[17.5px] desktop:text-[18.5px] font-semibold tracking-[0.01em] text-royal-red whitespace-nowrap transition-colors duration-200 hover:bg-royal-black hover:text-white hover:border-b-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red group"
                >
                  <span>{NAV_CTA.label}</span>
                  <ArrowRightIcon className="h-4 w-4 desktop:h-[18px] desktop:w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                {/* Mobile & Portrait-Tablet Hamburger Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen((prev) => {
                      if (prev) {
                        setMobileProductsOpen(false);
                        setMobileMaterialsOpen(false);
                        setMobileQualityOpen(false);
                        setMobileCertificatesOpen(false);
                      }
                      return !prev;
                    });
                  }}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation-panel"
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/45 bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-royal-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red"
                >
                  <span className="sr-only">
                    {mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  </span>
                  <div className="relative h-4 w-5">
                    <span
                      className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-200 ease-out ${
                        mobileMenuOpen ? 'top-[7px] rotate-45' : 'top-0'
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-[7px] block h-[2px] w-5 bg-current transition-opacity duration-150 ${
                        mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <span
                      className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-200 ease-out ${
                        mobileMenuOpen ? 'top-[7px] -rotate-45' : 'top-[14px]'
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coordinated Royal Steel Red Mobile / Portrait-Tablet Navigation Panel */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden absolute left-0 right-0 top-full z-40 max-h-[calc(100vh-83px)] sm:max-h-[calc(100vh-91px)] overflow-y-auto border-t border-white/20 border-b border-[#B90B21] bg-royal-red shadow-[0_14px_28px_-8px_rgba(17,17,17,0.28)] transition-all duration-200 ease-out origin-top ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="mx-auto max-w-[1540px] px-4 sm:px-6 py-4">
          <ul className="divide-y divide-white/15">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;

              if (item.hasProductsDropdown) {
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-expanded={mobileProductsOpen}
                      aria-controls="mobile-products-submenu"
                      onClick={() => setMobileProductsOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between py-3.5 px-3.5 font-nav font-semibold text-[17px] tracking-[-0.005em] transition-colors duration-150 border-l-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                        isActive || mobileProductsOpen
                          ? 'border-l-white text-white bg-white/15'
                          : 'border-l-transparent text-white/95 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          mobileProductsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="mobile-products-submenu"
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        mobileProductsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2 mb-3 rounded-[6px] bg-[#C80D25] border border-white/20 p-2.5 shadow-sm">
                          <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-4">
                            {PRODUCT_DROPDOWN_COLUMNS.map((column, colIdx) => (
                              <ul
                                key={colIdx}
                                className={`divide-y divide-white/15 ${
                                  colIdx === 1
                                    ? 'border-t border-white/20 sm:border-t-0 sm:border-l sm:pl-4'
                                    : ''
                                }`}
                              >
                                {column.map((product) => (
                                  <li key={product.label}>
                                    <a
                                      href={product.href}
                                      tabIndex={mobileMenuOpen && mobileProductsOpen ? 0 : -1}
                                      onClick={(event) => handleLinkSelect(product.href, event)}
                                      className="flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] uppercase tracking-[0.06em] text-white/95 transition-colors duration-150 hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837]"
                                    >
                                      {product.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }

              if (item.hasMaterialsDropdown) {
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-expanded={mobileMaterialsOpen}
                      aria-controls="mobile-materials-submenu"
                      onClick={() => setMobileMaterialsOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between py-3.5 px-3.5 font-nav font-semibold text-[17px] tracking-[-0.005em] transition-colors duration-150 border-l-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                        isActive || mobileMaterialsOpen
                          ? 'border-l-white text-white bg-white/15'
                          : 'border-l-transparent text-white/95 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          mobileMaterialsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="mobile-materials-submenu"
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        mobileMaterialsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2 mb-3 rounded-[6px] bg-[#C80D25] border border-white/20 p-2.5 shadow-sm">
                          <ul className="divide-y divide-white/15">
                            {MATERIAL_DROPDOWN_ITEMS.map((material) => (
                              <li key={material.slug}>
                                <a
                                  href={material.href}
                                  tabIndex={mobileMenuOpen && mobileMaterialsOpen ? 0 : -1}
                                  onClick={(event) => handleLinkSelect(material.href, event)}
                                  className="flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] tracking-[0.02em] text-white/95 transition-colors duration-150 hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837]"
                                >
                                  {material.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }

              if (item.hasQualityDropdown) {
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-expanded={mobileQualityOpen}
                      aria-controls="mobile-quality-submenu"
                      onClick={() => setMobileQualityOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between py-3.5 px-3.5 font-nav font-semibold text-[17px] tracking-[-0.005em] transition-colors duration-150 border-l-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                        isActive || mobileQualityOpen
                          ? 'border-l-white text-white bg-white/15'
                          : 'border-l-transparent text-white/95 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          mobileQualityOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="mobile-quality-submenu"
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        mobileQualityOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2 mb-3 rounded-[6px] bg-white border border-[#E2E6EA] border-t-[3px] border-t-[#111111] p-2.5 shadow-sm">
                          <ul className="divide-y divide-[#F1F3F5]">
                            {QUALITY_DROPDOWN_ITEMS.map((qItem) => (
                              <li key={qItem.slug}>
                                <a
                                  href={qItem.href}
                                  tabIndex={mobileMenuOpen && mobileQualityOpen ? 0 : -1}
                                  onClick={(event) => handleLinkSelect(qItem.href, event)}
                                  className="flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] tracking-[0.02em] text-[#23292F] transition-colors duration-150 hover:bg-[#FFF5F6] hover:text-[#E31837] hover:border-l-[#E31837] focus-visible:outline-none focus-visible:bg-[#FFF5F6] focus-visible:text-[#E31837]"
                                >
                                  {qItem.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }

              if (item.hasCertificatesDropdown) {
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-expanded={mobileCertificatesOpen}
                      aria-controls="mobile-certificates-submenu"
                      onClick={() => setMobileCertificatesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between py-3.5 px-3.5 font-nav font-semibold text-[17px] tracking-[-0.005em] transition-colors duration-150 border-l-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                        isActive || mobileCertificatesOpen
                          ? 'border-l-white text-white bg-white/15'
                          : 'border-l-transparent text-white/95 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          mobileCertificatesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="mobile-certificates-submenu"
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        mobileCertificatesOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-2 mb-3 rounded-[6px] bg-[#C80D25] border border-white/20 p-2.5 shadow-sm">
                          <ul className="divide-y divide-white/15">
                            {CERTIFICATE_DROPDOWN_ITEMS.map((cert) => (
                              <li key={cert.slug}>
                                <a
                                  href={cert.href}
                                  tabIndex={mobileMenuOpen && mobileCertificatesOpen ? 0 : -1}
                                  onClick={(event) => handleLinkSelect(cert.href, event)}
                                  className="flex items-center w-full py-2.5 px-3 rounded-[4px] border-l-[2.5px] border-l-transparent font-nav font-semibold text-[13px] tracking-[0.02em] text-white/95 transition-colors duration-150 hover:bg-white hover:text-[#E31837] hover:border-l-white focus-visible:outline-none focus-visible:bg-white focus-visible:text-[#E31837]"
                                >
                                  {cert.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={(event) => handleLinkSelect(item.href, event)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between py-3.5 px-3.5 font-nav font-semibold text-[17px] tracking-[-0.005em] transition-colors duration-150 border-l-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                      isActive
                        ? 'border-l-white text-white bg-white/15'
                        : 'border-l-transparent text-white/95 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 pt-4 border-t border-white/20 md:hidden">
            <a
              href={NAV_CTA.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={(event) => handleLinkSelect(NAV_CTA.href, event)}
              className="flex w-full items-center justify-center gap-2.5 rounded-[4px] bg-white border-b-[3px] border-b-[#D5DCE2] px-6 py-3.5 text-[18px] font-semibold tracking-[0.01em] text-royal-red transition-colors duration-200 hover:bg-royal-black hover:text-white hover:border-b-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red group"
            >
              <span>{NAV_CTA.label}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
