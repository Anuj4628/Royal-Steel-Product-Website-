import { useEffect, useRef } from 'react';
import { COMPANY_INFO } from '../../data/company';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';

/**
 * Clean White Call To Action section featuring bold Charcoal & Royal Red typography,
 * a centered architectural frame, and sequenced ScrollTrigger entrance.
 */
export default function CTASection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const ctaTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      ctaTl
        .from('[data-cta-label]', {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-cta-title]',
          {
            opacity: 0,
            yPercent: 100,
            duration: 0.6,
            ease: 'power4.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.1
        )
        .from(
          '[data-cta-desc]',
          {
            opacity: 0,
            y: 14,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.24
        )
        .from(
          '[data-cta-btn]',
          {
            opacity: 0,
            y: 14,
            duration: 0.45,
            stagger: 0.09,
            ease: 'power3.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.34
        )
        .from(
          '[data-cta-contact]',
          {
            opacity: 0,
            y: 10,
            duration: 0.4,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.48
        );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="get-quote"
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="w-full bg-royal-red py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        <div className="relative mx-auto max-w-[1160px] bg-white border border-[#DFE3E8] border-t-[4px] border-t-royal-red rounded-[4px] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center shadow-[0_14px_34px_-18px_rgba(37,42,48,0.12)]">
          <div
            data-cta-label
            className="inline-flex items-center justify-center gap-3 mb-4"
          >
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
              LET&apos;S DISCUSS YOUR REQUIREMENTS
            </span>
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
          </div>

          <h2
            id="cta-heading"
            className="overflow-hidden font-display font-extrabold text-[42px] sm:text-[56px] lg:text-[66px] leading-[0.96] tracking-[0.005em] text-[#252A30] uppercase"
          >
            <span data-cta-title className="block">
              LOOKING FOR RELIABLE{' '}
              <span className="text-royal-red">STEEL PRODUCTS?</span>
            </span>
          </h2>

          <p
            data-cta-desc
            className="mt-4 mx-auto font-body text-[16px] sm:text-[18px] leading-[1.65] text-royal-charcoal max-w-[640px]"
          >
            Connect with our team to discuss your industrial product requirements and get the
            right assistance.
          </p>

          <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              data-cta-btn
              href="/contact#contact-inquiry-form"
              onClick={(event) => {
                event.preventDefault();
                navigateTo('/contact#contact-inquiry-form');
              }}
              className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-royal-red border-b-[3px] border-b-royal-red-edge px-7 sm:px-8 py-3.5 sm:py-4 font-body text-[16px] font-semibold tracking-[0.01em] text-white transition-all duration-200 hover:bg-royal-red-hover hover:-translate-y-0.5 active:bg-royal-red-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 group"
            >
              <span>Get a Quote</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  d="M3 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              data-cta-btn
              href="#contact"
              className="inline-flex items-center justify-center rounded-[4px] border-[1.5px] border-[#252A30] bg-white px-7 sm:px-8 py-3.5 sm:py-4 font-body text-[16px] font-semibold tracking-[0.01em] text-[#252A30] transition-all duration-200 hover:bg-[#252A30] hover:text-white hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#252A30] focus-visible:ring-offset-2"
            >
              Contact Us
            </a>
          </div>

          <div
            data-cta-contact
            className="mt-8 pt-6 border-t border-[#E5E8EC] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-[13.5px] text-royal-charcoal"
          >
            <span>
              Direct RFQ:{' '}
              <a
                href={COMPANY_INFO.emails[0].href}
                className="font-semibold text-royal-black hover:text-royal-red transition-colors"
              >
                {COMPANY_INFO.emails[0].label}
              </a>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#CBD2D9]">
              |
            </span>
            <span>
              Sales Desk:{' '}
              <a
                href={COMPANY_INFO.phones[0].href}
                className="font-semibold text-royal-black hover:text-royal-red transition-colors"
              >
                {COMPANY_INFO.phones[0].label}
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
