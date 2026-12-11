import { useEffect, useRef } from 'react';
import { ABOUT_OPERATIONS } from '../../../data/about';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../../utils/gsapConfig';

/**
 * Section 08: Driven By People. Built On Industrial Expertise.
 * Dark charcoal closing brand story featuring authentic Royal Steel uniform inspection photography.
 */
export default function AboutOperationsSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.from('[data-about-ops-image]', {
        opacity: 0,
        x: -24,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-about-ops-image]',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-about-ops-content]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about-operations"
      ref={sectionRef}
      aria-labelledby="about-operations-heading"
      className="w-full bg-[#161A1E] py-16 sm:py-20 lg:py-24 text-white border-b border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-16">
          {/* LEFT: Prominent Royal Steel Uniform Quality Inspection Showcase */}
          <div data-about-ops-image className="lg:col-span-7">
            <div className="relative rounded-[10px] overflow-hidden border border-white/15 bg-[#111418]">
              <img
                src={ABOUT_OPERATIONS.image}
                alt={ABOUT_OPERATIONS.imageAlt}
                width={1248}
                height={832}
                className="w-full aspect-[3/2] object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              {/* Bottom crisp caption bar (no gradient overlay hiding photo) */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111418] border-t border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-royal-red shrink-0" />
                  <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-white">
                    In-House Quality Inspection &amp; Stock Control
                  </span>
                </div>
                <span className="font-body text-[11.5px] font-bold tracking-[0.14em] uppercase text-white/70">
                  MUMBAI STOCKYARD
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Human & Operational Expertise Story */}
          <div className="lg:col-span-5">
            <div data-about-ops-content className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
              <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/75">
                {ABOUT_OPERATIONS.eyebrow}
              </span>
            </div>

            <h2
              id="about-operations-heading"
              data-about-ops-content
              className="font-display font-extrabold text-[38px] sm:text-[46px] lg:text-[54px] leading-[0.95] tracking-[0.005em] text-white uppercase"
            >
              {ABOUT_OPERATIONS.headingLine1}
              <span className="block mt-1 text-royal-red">{ABOUT_OPERATIONS.headingLine2}</span>
            </h2>

            <div data-about-ops-content className="mt-5 space-y-3.5">
              {ABOUT_OPERATIONS.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="font-body text-[15px] sm:text-[16px] leading-[1.7] text-white/85"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* 3 Operational Pillars */}
            <div data-about-ops-content className="mt-7 space-y-3 border-t border-white/15 pt-6">
              {ABOUT_OPERATIONS.pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-[6px] border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <span className="font-display font-bold text-[15px] tracking-[0.08em] text-royal-red pt-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-body text-[14px] sm:text-[15px] font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 font-body text-[13px] sm:text-[13.5px] leading-[1.55] text-white/75">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div data-about-ops-content className="mt-8">
              <a
                href="#get-quote"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-royal-red px-7 py-3.5 font-nav text-[14px] sm:text-[15px] font-semibold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-royal-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161A1E]"
              >
                <span>Request Material Inquiry</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
