import { useEffect, useRef } from 'react';
import { ABOUT_EXPERTISE } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 07: Our Industrial Product Expertise.
 * Architectural 6-category capability showcase distinct from the Homepage product cards.
 */
export default function AboutProductExpertiseSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-exp-header]', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-exp-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.from('[data-about-exp-card]', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-exp-grid]',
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
      id="about-expertise"
      ref={sectionRef}
      aria-labelledby="about-expertise-heading"
      className="w-full bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8]"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div
          data-about-exp-intro
          className="mx-auto max-w-[780px] text-center mb-12 sm:mb-14"
        >
          <div
            data-about-exp-header
            className="inline-flex items-center justify-center gap-3 mb-3.5"
          >
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
              COMPLETE SUPPLY PORTFOLIO
            </span>
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
          </div>

          <h2
            id="about-expertise-heading"
            data-about-exp-header
            className="font-display font-extrabold text-[40px] sm:text-[52px] lg:text-[60px] leading-[0.98] tracking-[0.005em] text-royal-black uppercase"
          >
            OUR INDUSTRIAL <span className="text-royal-red">PRODUCT EXPERTISE</span>
          </h2>

          <p
            data-about-exp-header
            className="mt-4 mx-auto font-body text-[16px] sm:text-[17.5px] leading-[1.65] text-royal-charcoal max-w-[640px]"
          >
            Six core steel and piping product divisions stocked and supplied across stainless steel,
            carbon steel, alloy steel, and nickel alloy grades.
          </p>
        </div>

        {/* 6 Capability Cards (Architectural White Cards with Charcoal & Red Framing) */}
        <div
          data-about-exp-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8"
        >
          {ABOUT_EXPERTISE.map((item) => (
            <article
              key={item.code}
              data-about-exp-card
              className="group flex flex-col bg-white border border-[#DCE1E7] rounded-[8px] overflow-hidden shadow-[0_6px_18px_-10px_rgba(17,17,17,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-royal-red/70 hover:shadow-[0_16px_32px_-12px_rgba(17,17,17,0.18)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEFF3] border-b border-[#E5E8EC]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute top-3 left-3 inline-flex items-center justify-center rounded-full bg-royal-black text-white px-3 py-1 font-body text-[11px] font-bold tracking-[0.1em] border border-white/20">
                  {item.code}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-6 sm:p-7">
                <h3 className="font-display font-extrabold text-[26px] sm:text-[28px] leading-[1.06] uppercase text-royal-black group-hover:text-royal-red transition-colors duration-200">
                  {item.name}
                </h3>

                <p className="mt-2.5 font-body text-[14.5px] sm:text-[15px] leading-[1.62] text-royal-charcoal">
                  {item.description}
                </p>

                <div className="mt-auto pt-5">
                  <a
                    href="#get-quote"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE1E7] bg-[#F7F8FA] px-5 py-2 font-body text-[13px] font-semibold text-royal-black transition-all duration-200 group-hover:border-royal-red group-hover:bg-royal-red group-hover:text-white"
                  >
                    <span>Request Specifications</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
