import { useEffect, useRef } from 'react';
import { ABOUT_HERO } from '../../../data/about';
import { COMPANY_INFO } from '../../../data/company';
import { navigateTo } from '../../../utils/router';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 01: Editorial About Us Hero.
 * Features a full-bleed dark industrial stage, a 16:9 Indian steel facility
 * photograph, overlapping Charcoal editorial panel, and capsule CTA buttons.
 */
export default function AboutHeroSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('[data-about-hero-img]', {
        scale: 1.05,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      }).from(
        '[data-about-hero-text]',
        {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        0.18
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about-hero"
      ref={sectionRef}
      aria-labelledby="about-hero-heading"
      className="relative w-full bg-[#161A1E] text-white pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 border-b-[4px] border-b-royal-red overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        {/* Cinematic Facility Frame */}
        <div className="relative">
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[6px] border border-white/15 bg-[#23292F]">
            <img
              data-about-hero-img
              src={ABOUT_HERO.image}
              alt={ABOUT_HERO.imageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Overlapping Architectural Editorial Card (Desktop) / Stacked cleanly on Mobile */}
          <div className="relative lg:-mt-28 lg:ml-8 xl:ml-12 z-10 mt-6 max-w-[820px] bg-[#1D2228] border border-white/15 border-t-[4px] border-t-royal-red rounded-[6px] p-6 sm:p-8 lg:p-10 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.5)]">
            <div data-about-hero-text className="flex items-center gap-3 mb-3.5">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.16em] uppercase text-white/80">
                {ABOUT_HERO.eyebrow}
              </span>
            </div>

            <h1
              id="about-hero-heading"
              data-about-hero-text
              className="font-display font-extrabold text-[40px] sm:text-[52px] lg:text-[62px] leading-[0.96] tracking-[0.005em] text-white uppercase"
            >
              <span className="block">{ABOUT_HERO.titleLine1}</span>
              <span className="block text-royal-red mt-1">{ABOUT_HERO.titleLine2}</span>
            </h1>

            <p
              data-about-hero-text
              className="mt-4 font-body text-[15.5px] sm:text-[17px] leading-[1.68] text-white/85 max-w-[700px]"
            >
              {ABOUT_HERO.description}
            </p>

            {/* Capsule / Pill Action Buttons */}
            <div data-about-hero-text className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#about-expertise"
                className="inline-flex items-center gap-2.5 rounded-full bg-royal-red px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-royal-red-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D2228] group"
              >
                <span>Explore Product Range</span>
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
                href="/contact#contact-inquiry-form"
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo('/contact#contact-inquiry-form');
                }}
                className="inline-flex items-center rounded-full border border-white/40 bg-transparent px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-white hover:text-royal-black hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D2228]"
              >
                Request a Quote
              </a>

              <a
                href={COMPANY_INFO.catalogue.href}
                download={COMPANY_INFO.catalogue.fileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-body text-[15px] font-semibold text-white transition-all duration-200 hover:bg-white hover:text-royal-black hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D2228]"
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
                <span>{COMPANY_INFO.catalogue.label}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Identity Bar */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-7">
          {ABOUT_HERO.highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3.5 border-l-[3px] border-l-royal-red pl-4"
            >
              <div>
                <span className="block font-body text-[11px] font-semibold tracking-[0.14em] uppercase text-white/60">
                  {item.label}
                </span>
                <span className="font-body text-[15.5px] font-semibold text-white">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
