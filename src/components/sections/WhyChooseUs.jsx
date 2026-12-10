import { useEffect, useRef } from 'react';
import warehouseImg from '../../assets/images/why-royal-steel-warehouse.webp';
import { COMPANY_INFO } from '../../data/company';
import { MATERIAL_CATEGORIES, WHY_CHOOSE_FEATURES } from '../../data/materials';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

/**
 * Why Choose Us section with a centered introduction above the split layout,
 * full Royal Steel Red background, clip-path warehouse reveal, and staggered strengths.
 */
export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-why-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      introTl
        .from('[data-why-label]', {
          opacity: 0,
          y: 10,
          duration: 0.4,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-why-title]',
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
          '[data-why-desc]',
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

      // Left-side warehouse clip-path reveal
      gsap.from('[data-why-photo]', {
        clipPath: 'inset(0 100% 0 0%)',
        scale: 1.05,
        duration: 0.9,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'clipPath,transform',
        scrollTrigger: {
          trigger: '[data-why-photo]',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-why-meta]', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-why-meta]',
          start: 'top 90%',
          once: true,
        },
      });

      // Right-side capability pillars staggered reveal
      gsap.from('[data-why-card]', {
        opacity: 0,
        x: 28,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-why-right]',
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
      id="about"
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="w-full bg-royal-red py-16 sm:py-20 lg:py-24 border-b border-[#B90B21] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        {/* Centered Section Introduction */}
        <div
          data-why-intro
          className="mx-auto max-w-[780px] text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <div
            data-why-label
            className="inline-flex items-center justify-center gap-3 mb-3.5"
          >
            <span aria-hidden="true" className="h-[3px] w-7 bg-white shrink-0" />
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-white/90">
              WHY ROYAL STEEL
            </span>
            <span aria-hidden="true" className="h-[3px] w-7 bg-white shrink-0" />
          </div>

          <h2
            id="why-choose-heading"
            className="overflow-hidden font-display font-extrabold text-[44px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[0.005em] text-white uppercase"
          >
            <span data-why-title className="block">
              WHY CHOOSE US?
            </span>
          </h2>

          <p
            data-why-desc
            className="mt-4 mx-auto font-body text-[16px] sm:text-[17.5px] leading-[1.68] text-white/95 max-w-[680px]"
          >
            Royal Steel is an ISO 9001:2015 certified stockist and supplier of ferrous and
            non-ferrous metals in Mumbai, delivering stainless steel, carbon steel, alloy steel,
            and nickel alloy products with a strong focus on quality and reliable service.
          </p>
        </div>

        {/* Split Layout Below Centered Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-10 xl:gap-14">
          {/* LEFT SIDE: Indian Industrial Warehouse Composition */}
          <div className="lg:col-span-5 xl:col-span-6">
            <div className="relative pb-4 pr-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 top-4 left-4 bg-royal-black"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden border-[3px] border-white bg-white">
                <img
                  data-why-photo
                  src={warehouseImg}
                  alt="Royal Steel industrial warehouse and stockyard facility in India storing bundled stainless steel pipes, flanges, fittings, and plates"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Business Profile & Quality Strip */}
            <div
              id="certificates"
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div
                data-why-meta
                className="bg-white text-royal-black border border-black/10 border-l-[4px] border-l-royal-black p-4 sm:p-5 rounded-[3px]"
              >
                <span className="block font-body text-[11.5px] font-bold tracking-[0.12em] uppercase text-royal-red">
                  BUSINESS PROFILE
                </span>
                <p className="mt-1 font-display font-extrabold text-[24px] leading-[1.08] text-royal-black uppercase">
                  Stockist &amp; Suppliers
                </p>
                <p className="mt-1 font-body text-[13.5px] text-royal-charcoal">
                  Ferrous &amp; Non-Ferrous Metals · Mumbai
                </p>
              </div>

              <div
                id="quality"
                data-why-meta
                className="bg-royal-black text-white border border-white/15 border-l-[4px] border-l-white p-4 sm:p-5 rounded-[3px]"
              >
                <span className="block font-body text-[11.5px] font-bold tracking-[0.12em] uppercase text-white/75">
                  QUALITY MANAGEMENT
                </span>
                <p className="mt-1 font-display font-extrabold text-[26px] leading-[1.05] text-white uppercase">
                  ISO 9001:2015
                </p>
                <p className="mt-1 font-body text-[13.5px] text-white/80">
                  Certified Quality-Focused Supply
                </p>
              </div>
            </div>

            {/* Verified Material Grades Box */}
            <div
              id="material"
              data-why-meta
              className="mt-4 bg-white text-royal-black border border-black/10 p-5 rounded-[3px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-body text-[12px] font-bold tracking-[0.12em] uppercase text-royal-black">
                  METALS &amp; GRADES SUPPLIED
                </span>
                <span className="font-body text-[11.5px] font-bold text-royal-red">
                  SS {COMPANY_INFO.ssGrades.join(' · ')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {MATERIAL_CATEGORIES.map((grade) => (
                  <span
                    key={grade}
                    className="inline-block rounded-[3px] border border-[#DCE1E7] bg-[#F7F8FA] px-2.5 py-1 font-body text-[12.5px] font-medium text-royal-charcoal-dark"
                  >
                    {grade}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: 4 High-Contrast Capability Cards + CTAs */}
          <div data-why-right className="lg:col-span-7 xl:col-span-6">
            <div className="space-y-4">
              {WHY_CHOOSE_FEATURES.map((item) => (
                <div
                  key={item.code}
                  data-why-card
                  className="bg-white text-royal-black border border-black/10 rounded-[4px] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-[3px] bg-royal-black text-white font-body text-[13px] font-bold tracking-[0.04em] border-b-[3px] border-b-royal-red">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-body font-bold text-[17.5px] sm:text-[18.5px] text-royal-black leading-[1.3]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 font-body text-[14.5px] sm:text-[15px] leading-[1.6] text-royal-charcoal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div data-why-card className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#get-quote"
                className="inline-flex items-center gap-2.5 rounded-[4px] bg-royal-black border-b-[3px] border-b-[#000000] px-6 py-3.5 font-body text-[15.5px] font-semibold tracking-[0.01em] text-white transition-colors duration-200 hover:bg-white hover:text-royal-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red group"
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

              <a
                href="#contact"
                className="inline-flex items-center rounded-[4px] border-[1.5px] border-white bg-transparent px-6 py-3.5 font-body text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-royal-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red"
              >
                Contact Sales Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
