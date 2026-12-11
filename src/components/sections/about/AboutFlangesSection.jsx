import { useEffect, useRef } from 'react';
import { ABOUT_FLANGES } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 04: Industrial Flanges Spotlight (Dark Charcoal Contrast, Content Left, Image Right).
 */
export default function AboutFlangesSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-flanges-left]', {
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

      gsap.from('[data-about-flanges-img]', {
        opacity: 0,
        x: 24,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-flanges-img]',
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
      id="about-flanges"
      ref={sectionRef}
      aria-labelledby="about-flanges-heading"
      className="w-full bg-[#1E2329] py-16 sm:py-20 lg:py-24 text-white border-b border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-16">
          {/* LEFT: Flange Specifications & Copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div data-about-flanges-left className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/75">
                {ABOUT_FLANGES.eyebrow}
              </span>
            </div>

            <h2
              id="about-flanges-heading"
              data-about-flanges-left
              className="font-display font-extrabold text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.96] tracking-[0.005em] text-white uppercase"
            >
              INDUSTRIAL <span className="text-royal-red">FLANGES</span>
            </h2>

            <p
              data-about-flanges-left
              className="mt-4 font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/85"
            >
              {ABOUT_FLANGES.description}
            </p>

            {/* Available Flange Types */}
            <div data-about-flanges-left className="mt-6">
              <span className="block font-body text-[11.5px] font-bold tracking-[0.14em] uppercase text-white/70 mb-3">
                FLANGE TYPES SUPPLIED
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ABOUT_FLANGES.types.map((type) => (
                  <div
                    key={type}
                    className="flex items-center gap-2 rounded-[5px] border border-white/15 bg-white/[0.05] px-3 py-2.5 font-body text-[13px] font-semibold text-white"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 bg-royal-red shrink-0" />
                    <span>{type}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Material Options */}
            <div data-about-flanges-left className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-body text-[11.5px] font-bold tracking-[0.12em] uppercase text-white/65 mr-1">
                Materials:
              </span>
              {ABOUT_FLANGES.materials.map((mat) => (
                <span
                  key={mat}
                  className="rounded-full border border-white/20 px-3 py-1 font-body text-[12px] font-medium text-white/90"
                >
                  {mat}
                </span>
              ))}
            </div>

            <div data-about-flanges-left className="mt-7">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 font-body text-[15px] font-semibold text-royal-black transition-all duration-200 hover:bg-royal-red hover:text-white hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E2329] group"
              >
                <span>Enquire for Industrial Flanges</span>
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

          {/* RIGHT: Flange Product Photography */}
          <div data-about-flanges-img className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative pb-4 pl-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 top-5 right-5 rounded-[8px] bg-royal-red"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[8px] border-[3px] border-white bg-[#ECEFF3]">
                <img
                  src={ABOUT_FLANGES.image}
                  alt={ABOUT_FLANGES.imageAlt}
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
