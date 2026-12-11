import { useEffect, useRef } from 'react';
import { ABOUT_FASTENERS } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 05: Industrial Fasteners Spotlight.
 * Architectural white-background split box with large inset photography
 * on the left and clean specification tags on the right.
 */
export default function AboutFastenersSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-fasteners-box]', {
        opacity: 0,
        y: 22,
        duration: 0.6,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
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
      id="about-fasteners"
      ref={sectionRef}
      aria-labelledby="about-fasteners-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8] overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div
          data-about-fasteners-box
          className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#F8F9FA] border border-[#DFE3E8] border-t-[4px] border-t-royal-red rounded-[8px] overflow-hidden"
        >
          {/* Left Wide Bench Image */}
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#ECEFF3]">
            <img
              src={ABOUT_FASTENERS.image}
              alt={ABOUT_FASTENERS.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Right Fastener Details */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-white lg:border-l border-[#DFE3E8]">
            <div className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[12px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
                {ABOUT_FASTENERS.eyebrow}
              </span>
            </div>

            <h2
              id="about-fasteners-heading"
              className="font-display font-extrabold text-[38px] sm:text-[46px] lg:text-[52px] leading-[0.96] tracking-[0.005em] text-royal-black uppercase"
            >
              INDUSTRIAL <span className="text-royal-red">FASTENERS</span>
            </h2>

            <p className="mt-4 font-body text-[15px] sm:text-[16px] leading-[1.68] text-royal-charcoal">
              {ABOUT_FASTENERS.description}
            </p>

            {/* Component Checklist */}
            <ul className="mt-5 space-y-2 border-t border-[#E5E8EC] pt-4">
              {ABOUT_FASTENERS.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 font-body text-[14px] font-semibold text-royal-black"
                >
                  <span aria-hidden="true" className="h-2 w-2 bg-royal-red shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Material Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {ABOUT_FASTENERS.materials.map((mat) => (
                <span
                  key={mat}
                  className="rounded-full border border-[#DCE1E7] bg-[#F7F8FA] px-3 py-1 font-body text-[12px] font-semibold text-royal-charcoal-dark"
                >
                  {mat}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-full bg-royal-red px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-royal-black hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 group"
              >
                <span>Enquire for Fasteners</span>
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
