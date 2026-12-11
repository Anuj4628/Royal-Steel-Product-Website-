import { useEffect, useRef } from 'react';
import royalSteelLogo from '../../assets/logos/royal-steel-logo.jpg';
import { COMPANY_INFO } from '../../data/company';
import { PRODUCTS } from '../../data/products';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#product' },
  { label: 'Materials', href: '#material' },
  { label: 'Quality', href: '#quality' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact Us', href: '#contact' },
];

/**
 * Corporate Footer for Royal Steel with prominent brand logo,
 * Quick Links, Our Products, and verified Mumbai visiting-card contact details.
 */
export default function Footer() {
  const footerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !footerRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-footer-col]', {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, footerRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="w-full bg-[#181C21] text-white border-t-[4px] border-t-royal-red"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12">
          {/* COLUMN 1: Company Information */}
          <div data-footer-col className="lg:col-span-4">
            <a
              href="#home"
              aria-label="Royal Steel — Back to top"
              className="inline-flex items-center justify-center bg-white rounded-[4px] border-l-[4px] border-l-royal-red px-2.5 py-1.5 w-[274px] sm:w-[308px] h-[88px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-4 focus-visible:ring-offset-[#181C21]"
            >
              <img
                src={royalSteelLogo}
                alt="Royal Steel — An ISO 9001:2015 Certified Company"
                loading="lazy"
                decoding="async"
                className="rs-logo-crisp h-[86px] sm:h-[96px] w-auto max-w-none object-contain select-none"
              />
            </a>

            <p className="mt-5 font-body text-[14.5px] leading-[1.7] text-[#C5CCD4] max-w-[380px]">
              Royal Steel is a stockist and supplier of ferrous and non-ferrous metals, offering
              a wide range of stainless steel, carbon steel, alloy steel, nickel alloys, pipes,
              fittings, sheets, plates and industrial metal products.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] px-3.5 py-2 rounded-[3px]">
              <span aria-hidden="true" className="h-2 w-2 bg-royal-red" />
              <span className="font-body text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white/90">
                {COMPANY_INFO.tagline}
              </span>
            </div>

            <div className="mt-5">
              <a
                href={COMPANY_INFO.catalogue.href}
                download={COMPANY_INFO.catalogue.fileName}
                className="inline-flex items-center gap-2 rounded-[4px] bg-royal-red px-4 py-2.5 font-nav text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-royal-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
                  <path
                    d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13H13"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{COMPANY_INFO.catalogue.label} (PDF)</span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div data-footer-col className="lg:col-span-2">
            <h3 className="font-body text-[13px] font-bold tracking-[0.14em] uppercase text-white pb-3 border-b border-white/15">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 font-body text-[14.5px] font-medium text-[#C5CCD4] transition-colors duration-150 hover:text-white group"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-2 bg-royal-red/70 transition-all duration-150 group-hover:w-3 group-hover:bg-royal-red"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Products */}
          <div data-footer-col className="lg:col-span-2">
            <h3 className="font-body text-[13px] font-bold tracking-[0.14em] uppercase text-white pb-3 border-b border-white/15">
              OUR PRODUCTS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.href}
                    className="inline-flex items-center gap-2 font-body text-[14.5px] font-medium text-[#C5CCD4] transition-colors duration-150 hover:text-white group"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-2 bg-royal-red/70 transition-all duration-150 group-hover:w-3 group-hover:bg-royal-red"
                    />
                    <span>{product.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact Information */}
          <div data-footer-col className="lg:col-span-4">
            <h3 className="font-body text-[13px] font-bold tracking-[0.14em] uppercase text-white pb-3 border-b border-white/15">
              CONTACT INFORMATION
            </h3>

            <div className="mt-4 space-y-4 font-body text-[14.5px] text-[#C5CCD4]">
              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-royal-red mb-1">
                  CONTACT PERSON
                </span>
                <p className="font-semibold text-white">{COMPANY_INFO.contactPerson}</p>
              </div>

              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-royal-red mb-1">
                  MOBILE
                </span>
                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="inline-flex items-center gap-2 font-semibold text-white/95 hover:text-royal-red transition-colors duration-150"
                >
                  <span>{COMPANY_INFO.phones[0].label}</span>
                </a>
              </div>

              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-royal-red mb-1">
                  EMAIL
                </span>
                <a
                  href={COMPANY_INFO.emails[0].href}
                  className="inline-block text-white/95 hover:text-royal-red transition-colors duration-150 break-all"
                >
                  {COMPANY_INFO.emails[0].label}
                </a>
              </div>

              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-royal-red mb-1">
                  ADDRESS
                </span>
                <a
                  href={COMPANY_INFO.address.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Royal Steel Mumbai office address in Google Maps"
                  className="group inline-flex items-start gap-2 leading-[1.65] text-white/90 hover:text-white transition-colors duration-150"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mt-1 h-4 w-4 shrink-0 text-royal-red"
                  >
                    <path
                      d="M10 18C10 18 16 12.686 16 8C16 4.68629 13.3137 2 10 2C6.68629 2 4 4.68629 4 8C4 12.686 10 18 10 18Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="10" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.75" />
                  </svg>
                  <address className="not-italic group-hover:underline underline-offset-4">
                    {COMPANY_INFO.address.line1}
                    <br />
                    {COMPANY_INFO.address.line2}
                    <br />
                    {COMPANY_INFO.address.city}
                  </address>
                </a>
              </div>

              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-royal-red mb-1">
                  BRANCH OFFICE — {COMPANY_INFO.branch.name.toUpperCase()}
                </span>
                <p className="leading-[1.65] text-white/85">
                  {COMPANY_INFO.branch.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-white/10 bg-[#12161A]">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-[13px] text-[#9AA2AC]">
          <p>
            Copyright &copy; 2026{' '}
            <span className="font-semibold text-white">Royal Steel</span>. All Rights Reserved.
          </p>

          <p className="text-center">
            SEO and Design by{' '}
            <a
              href="https://sunmargindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-royal-red transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
            >
              SUNMARG INDIA
            </a>
          </p>

          <a
            href="#home"
            className="font-semibold text-white/85 hover:text-royal-red transition-colors duration-150"
          >
            Back to Top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
