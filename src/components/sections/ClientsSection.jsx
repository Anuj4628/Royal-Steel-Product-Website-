import { useEffect, useRef } from 'react';
import { CLIENTS } from '../../data/clients';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

/**
 * Our Clients section on a Charcoal backdrop with centered heading and
 * crisp pure-white logo cards entering in a coordinated staggered wave.
 */
export default function ClientsSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-clients-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      headerTl
        .from('[data-clients-label]', {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-clients-title]',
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
          '[data-clients-desc]',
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

      gsap.from('[data-client-card]', {
        opacity: 0,
        y: 18,
        scale: 0.96,
        duration: 0.48,
        stagger: { amount: 0.48, from: 'start' },
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-clients-grid]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="clients"
      ref={sectionRef}
      aria-labelledby="clients-heading"
      className="w-full bg-royal-charcoal-dark py-16 sm:py-20 lg:py-24 border-b border-white/10 text-white"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        {/* Centered Section Introduction */}
        <div
          data-clients-intro
          className="mx-auto max-w-[740px] text-center mb-12 sm:mb-14"
        >
          <div
            data-clients-label
            className="inline-flex items-center justify-center gap-3 mb-3.5"
          >
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/80">
              TRUSTED PARTNERSHIPS
            </span>
            <span aria-hidden="true" className="h-[3px] w-7 bg-royal-red shrink-0" />
          </div>

          <h2
            id="clients-heading"
            className="overflow-hidden font-display font-extrabold text-[44px] sm:text-[54px] lg:text-[62px] leading-[0.98] tracking-[0.005em] text-white uppercase"
          >
            <span data-clients-title className="block">
              OUR <span className="text-royal-red">CLIENTS</span>
            </span>
          </h2>

          <p
            data-clients-desc
            className="mt-4 mx-auto font-body text-[16px] sm:text-[18px] leading-[1.65] text-white/85 max-w-[580px]"
          >
            Building Relationships Through Quality and Trust.
          </p>
        </div>

        {/* 12 Client Logo Cards Grid (same compact card size, significantly larger logos) */}
        <div
          data-clients-grid
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5"
        >
          {CLIENTS.map((client) => (
            <div
              key={client.id}
              data-client-card
              className="group flex flex-col items-center justify-between bg-white border border-white/20 rounded-[4px] px-3 pt-2.5 pb-2.5 min-h-[146px] transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-red"
            >
              <div className="flex flex-1 w-full h-[88px] items-center justify-center">
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[84px] max-w-[185px] w-auto h-auto object-contain select-none"
                />
              </div>
              <span className="mt-1.5 pt-2 w-full border-t border-[#ECEFF3] text-center font-body text-[11px] font-semibold tracking-[0.04em] uppercase text-royal-charcoal group-hover:text-royal-red transition-colors duration-150">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
