import { useEffect, useRef } from 'react';
import { ABOUT_COMPANY } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 02: Company Introduction.
 * Clean white editorial layout pairing Royal Steel's genuine business profile
 * with an Indian stockyard inspection photograph.
 */
export default function AboutCompanySection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-company-left]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-about-company-img]', {
        opacity: 0,
        x: 24,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-company-img]',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about-company"
      ref={sectionRef}
      aria-labelledby="about-company-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8] overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div data-about-company-left className="flex items-center gap-3 mb-3.5">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
                {ABOUT_COMPANY.eyebrow}
              </span>
            </div>

            <h2
              id="about-company-heading"
              data-about-company-left
              className="font-display font-extrabold text-[38px] sm:text-[48px] lg:text-[54px] leading-[0.98] tracking-[0.005em] text-royal-black uppercase"
            >
              A DEPENDABLE PARTNER FOR{' '}
              <span className="text-royal-red">INDUSTRIAL METAL</span> REQUIREMENTS
            </h2>

            <div data-about-company-left className="mt-5 space-y-4 font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-royal-charcoal">
              {ABOUT_COMPANY.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            {/* Portfolio Chips */}
            <div data-about-company-left className="mt-6 pt-6 border-t border-[#E5E8EC]">
              <span className="block font-body text-[11.5px] font-bold tracking-[0.14em] uppercase text-royal-black mb-3">
                COMPLETE SUPPLY SPECTRUM
              </span>
              <div className="flex flex-wrap gap-2">
                {ABOUT_COMPANY.portfolioTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full border border-[#DCE1E7] bg-[#F7F8FA] px-3.5 py-1 font-body text-[12.5px] font-semibold text-royal-charcoal-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div data-about-company-left className="mt-7">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-full bg-royal-black px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-royal-red hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 group"
              >
                <span>Discuss Material Requirements</span>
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
            </div>
          </div>

          {/* Right Framed Industrial Photograph */}
          <div data-about-company-img className="lg:col-span-6">
            <div className="relative pb-4 pr-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 top-5 left-5 rounded-[6px] bg-royal-red"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[6px] border border-[#D4D9E0] bg-[#ECEFF3]">
                <img
                  src={ABOUT_COMPANY.image}
                  alt={ABOUT_COMPANY.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white/95 border-l-[4px] border-l-royal-red px-4 py-2 rounded-[4px]">
                  <span className="font-body text-[12px] font-bold tracking-[0.06em] uppercase text-royal-black">
                    {ABOUT_COMPANY.caption}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
