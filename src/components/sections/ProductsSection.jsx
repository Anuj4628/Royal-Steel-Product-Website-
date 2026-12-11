import { useEffect, useRef } from 'react';
import { PRODUCTS } from '../../data/products';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';
import { navigateTo } from '../../utils/router';

/**
 * Our Products section on a pure white background with a centered introduction
 * and 6 Royal Steel Red product cards entering sequentially from right to left.
 */
export default function ProductsSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-products-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      headerTl
        .from('[data-products-line]', {
          scaleX: 0,
          duration: 0.4,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
        })
        .from(
          '[data-products-label]',
          {
            opacity: 0,
            y: 10,
            duration: 0.4,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.08
        )
        .from(
          '[data-products-title]',
          {
            opacity: 0,
            yPercent: 100,
            duration: 0.6,
            ease: 'power4.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.16
        )
        .from(
          '[data-products-desc]',
          {
            opacity: 0,
            y: 14,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.32
        );

      // Right-to-left staggered entrance for all 6 product cards + subtle image settle
      gsap.from('[data-product-card]', {
        opacity: 0,
        x: 72,
        duration: 0.68,
        stagger: 0.11,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-products-grid]',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-product-img]', {
        scale: 1.07,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-products-grid]',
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
      id="product"
      ref={sectionRef}
      aria-labelledby="products-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-[#DFE3E8] overflow-hidden"
    >
      <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        {/* Centered Section Introduction */}
        <div
          data-products-intro
          className="mx-auto max-w-[760px] text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-3.5">
            <span
              data-products-line
              aria-hidden="true"
              className="h-[3px] w-7 bg-royal-red origin-right"
            />
            <span
              data-products-label
              className="font-body text-[12px] sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal"
            >
              OUR PRODUCT RANGE
            </span>
            <span
              data-products-line
              aria-hidden="true"
              className="h-[3px] w-7 bg-royal-red origin-left"
            />
          </div>

          <h2
            id="products-heading"
            className="overflow-hidden font-display font-extrabold text-[44px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[0.005em] text-royal-black uppercase"
          >
            <span data-products-title className="block">
              OUR <span className="text-royal-red">PRODUCTS</span>
            </span>
          </h2>

          <p
            data-products-desc
            className="mt-4 mx-auto font-body text-[16px] sm:text-[17.5px] leading-[1.65] text-royal-charcoal max-w-[620px]"
          >
            Explore our comprehensive range of steel products engineered to meet diverse
            industrial requirements.
          </p>
        </div>

        {/* 6 Royal Steel Red Product Cards (3x2 Desktop, 2x3 Tablet, 1x6 Mobile) */}
        <div
          data-products-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8"
        >
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              data-product-card
              className="group relative flex flex-col h-full bg-royal-red border border-[#C80D25] rounded-[4px] overflow-hidden shadow-[0_6px_18px_-8px_rgba(17,17,17,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-royal-black hover:shadow-[0_18px_36px_-12px_rgba(17,17,17,0.3)]"
            >
              {/* Top Charcoal Steel Header Rail */}
              <div
                aria-hidden="true"
                className="h-[4px] w-full bg-royal-charcoal-dark transition-colors duration-300 group-hover:bg-royal-black"
              />

              {/* Large 3:2 Studio Product Image */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#ECEFF3] border-b-[4px] border-b-royal-charcoal-dark">
                <img
                  data-product-img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Logo-inspired Chamfered Product Code Tag */}
                <div className="absolute bottom-0 left-0 inline-flex items-center gap-2 bg-royal-charcoal-dark text-white px-3.5 py-1.5 border-t-[2px] border-r-[2px] border-royal-red">
                  <span aria-hidden="true" className="h-2 w-2 bg-royal-red" />
                  <span className="font-body text-[11.5px] font-bold tracking-[0.12em] uppercase">
                    {product.code}
                  </span>
                </div>
              </div>

              {/* Art-Directed Royal Red Card Body */}
              <div className="flex flex-col flex-1 p-6 sm:p-7 text-white">
                <span className="font-body text-[11.5px] font-semibold tracking-[0.14em] uppercase text-white/80">
                  {product.category}
                </span>

                <h3 className="mt-1.5 font-display font-extrabold text-[28px] sm:text-[32px] leading-[1.02] tracking-[0.01em] text-white uppercase">
                  {product.name}
                </h3>

                <p className="mt-3 font-body text-[14.5px] sm:text-[15px] leading-[1.6] text-white/95">
                  {product.description}
                </p>

                <p className="mt-4 pt-3.5 border-t border-white/25 font-body text-[12px] font-medium tracking-[0.02em] text-white/85">
                  {product.specs}
                </p>

                {/* High-Contrast White -> Charcoal Explore Button */}
                <div className="mt-auto pt-5">
                  <a
                    href={product.href}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo(product.href);
                    }}
                    className="inline-flex w-full items-center justify-between rounded-[4px] bg-white border-l-[4px] border-l-royal-black px-4 py-3 font-body text-[14px] font-bold tracking-[0.02em] uppercase text-royal-black transition-all duration-200 group-hover:bg-royal-black group-hover:text-white group-hover:border-l-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal-red"
                  >
                    <span>Explore Products</span>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
