import { useEffect, useRef } from 'react';
import { ABOUT_SHEETS } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 06: Steel Sheets & Plates Spotlight on Royal Steel Red background.
 */
export default function AboutSheetsSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-sheets-left]', {
        opacity: 0,
        y: 16,
        duration: 0.5,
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

      gsap.from('[data-about-sheets-img]', {
        opacity: 0,
        x: 24,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-sheets-img]',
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
      id="about-sheets"
      ref={sectionRef}
      aria-labelledby="about-sheets-heading"
      className="w-full bg-royal-red py-16 sm:py-20 lg:py-24 text-white border-b border-[#B90B21] overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-14">
          {/* Left Content on Royal Red */}
          <div className="lg:col-span-5">
            <div data-about-sheets-left className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="h-[3px] w-7 bg-white shrink-0" />
              <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/90">
                {ABOUT_SHEETS.eyebrow}
              </span>
            </div>

            <h2
              id="about-sheets-heading"
              data-about-sheets-left
              className="font-display font-extrabold text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.96] tracking-[0.005em] text-white uppercase"
            >
              STEEL SHEETS &amp; PLATES
            </h2>

            <p
              data-about-sheets-left
              className="mt-4 font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/95"
            >
              {ABOUT_SHEETS.description}
            </p>

            <div data-about-sheets-left className="mt-6 space-y-3.5">
              {ABOUT_SHEETS.highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white text-royal-black rounded-[6px] p-4 border-l-[4px] border-l-royal-black"
                >
                  <h3 className="font-body text-[15.5px] font-bold text-royal-black">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-[13.5px] leading-[1.55] text-royal-charcoal">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div data-about-sheets-left className="mt-7">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-full bg-royal-black px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-white hover:text-royal-black hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red group"
              >
                <span>Enquire for Sheets &amp; Plates</span>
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

          {/* Right Wide Warehouse Photography */}
          <div data-about-sheets-img className="lg:col-span-7">
            <div className="relative pb-4 pr-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 top-5 left-5 rounded-[8px] bg-royal-black"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[8px] border-[3px] border-white bg-white">
                <img
                  src={ABOUT_SHEETS.image}
                  alt={ABOUT_SHEETS.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
