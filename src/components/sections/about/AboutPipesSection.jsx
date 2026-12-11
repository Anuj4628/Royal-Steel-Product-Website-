import { useEffect, useRef } from 'react';
import { ABOUT_PIPES } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 03: Pipes & Tubes Spotlight (Image Left, Content Right on Light Neutral Surface).
 */
export default function AboutPipesSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-pipes-img]', {
        opacity: 0,
        x: -24,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-about-pipes-item]', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-pipes-right]',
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
      id="about-pipes"
      ref={sectionRef}
      aria-labelledby="about-pipes-heading"
      className="w-full bg-[#F5F7FA] py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8] overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-16">
          {/* LEFT: Large Warehouse Product Image */}
          <div data-about-pipes-img className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[8px] border border-[#D4D9E0] bg-white p-2.5 shadow-[0_14px_32px_-14px_rgba(17,17,17,0.16)]">
              <div className="aspect-[3/2] w-full overflow-hidden rounded-[6px] bg-[#ECEFF3]">
                <img
                  src={ABOUT_PIPES.image}
                  alt={ABOUT_PIPES.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Structured Content */}
          <div data-about-pipes-right className="lg:col-span-6">
            <div data-about-pipes-item className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
                {ABOUT_PIPES.eyebrow}
              </span>
            </div>

            <h2
              id="about-pipes-heading"
              data-about-pipes-item
              className="font-display font-extrabold text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.96] tracking-[0.005em] text-royal-black uppercase"
            >
              PIPES &amp; <span className="text-royal-red">TUBES</span>
            </h2>

            <p
              data-about-pipes-item
              className="mt-4 font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-royal-charcoal"
            >
              {ABOUT_PIPES.description}
            </p>

            {/* 2x2 Feature Matrix */}
            <div
              data-about-pipes-item
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {ABOUT_PIPES.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-white border border-[#DCE1E7] border-l-[3px] border-l-royal-red rounded-[6px] p-4"
                >
                  <span className="block font-body text-[11px] font-bold tracking-[0.12em] uppercase text-royal-red">
                    {spec.label}
                  </span>
                  <p className="mt-1 font-body text-[14px] font-semibold text-royal-black leading-[1.45]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div data-about-pipes-item className="mt-7">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-full bg-royal-red px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-royal-red-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 group"
              >
                <span>Enquire for Pipes &amp; Tubes</span>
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
        </div>
      </div>
    </section>
  );
}
