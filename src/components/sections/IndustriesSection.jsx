import { useEffect, useRef, useState } from 'react';
import { INDUSTRIES } from '../../data/industries';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

/**
 * Industries We Serve section on light neutral background with centered intro
 * and 6 supplied industry visuals inside 3D flip cards.
 */
export default function IndustriesSection() {
  const [flippedId, setFlippedId] = useState(null);
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-industries-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      headerTl
        .from('[data-industries-label]', {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-industries-title]',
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
          '[data-industries-desc]',
          {
            opacity: 0,
            y: 14,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.25
        );

      gsap.from('[data-industry-card]', {
        opacity: 0,
        y: 28,
        scale: 0.96,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-industries-grid]',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCardToggle = (id) => {
    setFlippedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="industries"
      ref={sectionRef}
      aria-labelledby="industries-heading"
      className="w-full bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8]"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        {/* Centered Section Introduction */}
        <div
          data-industries-intro
          className="mx-auto max-w-[780px] text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <div
            data-industries-label
            className="inline-flex items-center justify-center gap-3 mb-3.5"
          >
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
              INDUSTRIES WE SERVE
            </span>
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
          </div>

          <h2
            id="industries-heading"
            className="overflow-hidden font-display font-extrabold text-[44px] sm:text-[54px] lg:text-[62px] leading-[0.98] tracking-[0.005em] text-royal-black uppercase"
          >
            <span data-industries-title className="block">
              POWERING INDUSTRIES{' '}
              <span className="text-royal-red">WITH QUALITY STEEL</span>
            </span>
          </h2>

          <p
            data-industries-desc
            className="mt-4 mx-auto font-body text-[16px] sm:text-[17.5px] leading-[1.65] text-royal-charcoal max-w-[620px]"
          >
            Supplying corrosion-resistant piping, flanges, fasteners, and structural steel built
            for demanding process and infrastructure environments.
          </p>
        </div>

        {/* 6 Flip Cards Grid */}
        <div
          data-industries-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8"
        >
          {INDUSTRIES.map((industry) => {
            const isFlipped = flippedId === industry.id;
            return (
              <div
                key={industry.id}
                data-industry-card
                data-flipped={isFlipped ? 'true' : 'false'}
                className="rs-flip-card h-[420px] sm:h-[430px]"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${industry.name} — ${
                    isFlipped
                      ? 'Showing details, activate to flip back'
                      : 'Activate to view application details'
                  }`}
                  onClick={() => handleCardToggle(industry.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleCardToggle(industry.id);
                    }
                  }}
                  className="rs-flip-inner rounded-[4px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-4"
                >
                  {/* FRONT SIDE */}
                  <div className="rs-flip-face flex flex-col bg-white border border-[#DFE3E8] rounded-[4px] overflow-hidden">
                    <div className="relative h-[230px] sm:h-[235px] w-full overflow-hidden bg-[#ECEFF3] border-b-[3px] border-b-royal-red">
                      <img
                        src={industry.image}
                        alt={industry.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-royal-black text-white font-body text-[11px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 border-l-[3px] border-l-royal-red">
                        {industry.code}
                      </span>
                    </div>

                    <div className="flex flex-col flex-1 p-5 sm:p-6">
                      <h3 className="font-display font-extrabold text-[24px] sm:text-[26px] leading-[1.1] tracking-[0.01em] uppercase text-royal-black">
                        {industry.name}
                      </h3>
                      <p className="mt-2 font-body text-[14.5px] leading-[1.58] text-royal-charcoal line-clamp-3">
                        {industry.shortDescription}
                      </p>

                      <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#F0F2F5] font-body text-[12.5px] font-semibold text-royal-red">
                        <span className="hidden lg:inline">Hover for Applications</span>
                        <span className="lg:hidden">Tap for Applications</span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                          <path
                            d="M2.5 8A5.5 5.5 0 0 1 12.6 5M13.5 2.5V5.5H10.5M13.5 8A5.5 5.5 0 0 1 3.4 11M2.5 13.5V10.5H5.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="rs-flip-face rs-flip-back flex flex-col bg-royal-charcoal-dark text-white border border-royal-charcoal border-t-[4px] border-t-royal-red rounded-[4px] p-6 sm:p-7 overflow-hidden">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-body text-[11.5px] font-bold tracking-[0.12em] uppercase text-royal-red">
                        {industry.code} · SECTOR OVERVIEW
                      </span>
                      <span className="lg:hidden font-body text-[11px] font-semibold uppercase tracking-[0.06em] text-white/70">
                        Tap to Flip
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-[25px] sm:text-[27px] leading-[1.1] uppercase text-white">
                      {industry.name}
                    </h3>

                    <p className="mt-3 font-body text-[14.5px] leading-[1.6] text-white/85">
                      {industry.fullDescription}
                    </p>

                    <div className="mt-4 pt-4 border-t border-white/15">
                      <span className="block font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-white/70 mb-2.5">
                        KEY APPLICATIONS
                      </span>
                      <ul className="space-y-2">
                        {industry.applications.map((app) => (
                          <li
                            key={app}
                            className="flex items-start gap-2.5 font-body text-[13.5px] leading-[1.45] text-white/95"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 bg-royal-red shrink-0"
                            />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <a
                        href="#get-quote"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-2 font-body text-[13.5px] font-semibold text-white hover:text-royal-red transition-colors duration-150"
                      >
                        <span>Request Sector Quote</span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
