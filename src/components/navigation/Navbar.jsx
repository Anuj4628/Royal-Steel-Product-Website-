import { useEffect, useRef, useState } from 'react';
import royalSteelLogo from '../../assets/logos/royal-steel-logo.jpg';
import { NAV_CTA, NAV_LINKS } from '../../data/navigation';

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

/**
 * Diagonal Split Primary Navbar for Royal Steel.
 * Left zone preserves a pure white background for the oversized original logo,
 * transitioning via a clean full-height angled edge into a Royal Steel Red
 * navigation zone housing white links and a contrasting white Get Quote CTA.
 */
export default function Navbar() {
  const [activeHref, setActiveHref] = useState(NAV_LINKS[0].href);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkSelect = (href) => {
    setActiveHref(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white border-b-[3px] border-b-[#E31837] shadow-[0_2px_10px_rgba(17,17,17,0.06)]"
    >
      {/* Inner overflow-x-clip keeps the full-bleed red zone clipped without clipping the mobile menu */}
      <div className="relative w-full overflow-x-clip">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-4 xl:px-7">
          <div className="flex h-[80px] sm:h-[88px] lg:h-[96px] xl:h-[106px] desktop:h-[112px] items-center">
            {/* LEFT SECTION: Pure White Logo Area */}
            <div className="relative z-10 shrink-0 h-full flex items-center bg-white pr-2 sm:pr-4">
              <a
                href="#home"
                onClick={() => handleLinkSelect('#home')}
                aria-label="Royal Steel — Home"
                className="shrink-0 h-full w-[200px] min-[400px]:w-[248px] sm:w-[288px] lg:w-[244px] xl:w-[336px] desktop:w-[376px] overflow-hidden inline-flex items-center justify-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-inset"
              >
                <img
                  src={royalSteelLogo}
                  alt="Royal Steel — An ISO 9001:2015 Certified Company"
                  className="rs-logo-crisp h-[68px] min-[400px]:h-[84px] sm:h-[96px] lg:h-[82px] xl:h-[112px] desktop:h-[125px] w-auto max-w-none object-contain select-none"
                />
              </a>
            </div>

            {/* RIGHT SECTION: Diagonal-Split Royal Steel Red Navigation & CTA Area */}
            <div className="relative z-10 flex-1 h-full flex items-center justify-end lg:justify-between pl-7 sm:pl-10 lg:pl-12 xl:pl-14 desktop:pl-16">
              {/* Full-height diagonal red background extending to the extreme right edge */}
              <div
                aria-hidden="true"
                className="rs-navbar-red-split pointer-events-none absolute inset-y-0 left-0 -right-[50vw] bg-royal-red -z-10"
              />

              {/* Desktop Navigation Links */}
              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center justify-center flex-1 h-full"
              >
                <ul className="flex items-center lg:gap-0.5 xl:gap-1 desktop:gap-1.5 h-full">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <li key={item.href} className="h-full flex items-center">
                        <a
                          href={item.href}
                          onClick={() => handleLinkSelect(item.href)}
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
                  onClick={() => handleLinkSelect(NAV_CTA.href)}
                  className="hidden md:inline-flex items-center gap-2.5 rounded-[4px] bg-white border-b-[3px] border-b-[#D5DCE2] md:px-5 md:py-2.5 lg:px-4 lg:py-2.5 xl:px-6 xl:py-3 desktop:px-7 desktop:py-3 md:text-[15.5px] lg:text-[15.5px] xl:text-[17.5px] desktop:text-[18.5px] font-semibold tracking-[0.01em] text-royal-red whitespace-nowrap transition-colors duration-200 hover:bg-royal-black hover:text-white hover:border-b-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red group"
                >
                  <span>{NAV_CTA.label}</span>
                  <ArrowRightIcon className="h-4 w-4 desktop:h-[18px] desktop:w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                {/* Mobile & Portrait-Tablet Hamburger Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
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
        className={`lg:hidden absolute left-0 right-0 top-full z-40 border-t border-white/20 border-b border-[#B90B21] bg-royal-red shadow-[0_14px_28px_-8px_rgba(17,17,17,0.28)] transition-all duration-200 ease-out origin-top ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="mx-auto max-w-[1540px] px-4 sm:px-6 py-4">
          <ul className="divide-y divide-white/15">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => handleLinkSelect(item.href)}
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
              onClick={() => handleLinkSelect(NAV_CTA.href)}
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
