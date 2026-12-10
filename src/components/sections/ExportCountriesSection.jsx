import { useEffect, useMemo, useRef, useState } from 'react';
import CountryFlag from '../common/CountryFlag';
import { PROPOSED_EXPORT_COUNTRIES } from '../../data/countries';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getGsapWithScrollTrigger } from '../../utils/gsapConfig';

/**
 * Countries We Export To section on a full Royal Steel Red background.
 * Mirrors the clean white-card + live search layout adapted to Royal Steel's
 * Red, White, Charcoal, and Black palette across 35 export destinations.
 */
export default function ExportCountriesSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PROPOSED_EXPORT_COUNTRIES;
    return PROPOSED_EXPORT_COUNTRIES.filter((country) =>
      country.name.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-export-intro]',
          start: 'top 90%',
          once: true,
        },
      });

      headerTl
        .from('[data-export-title]', {
          opacity: 0,
          yPercent: 100,
          duration: 0.6,
          ease: 'power4.out',
          immediateRender: false,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-export-line]',
          {
            scaleX: 0,
            duration: 0.4,
            ease: 'power3.out',
            immediateRender: false,
            clearProps: 'transform',
          },
          0.18
        )
        .from(
          '[data-export-desc]',
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.25
        )
        .from(
          '[data-export-search]',
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'opacity,transform',
          },
          0.32
        );

      gsap.from('[data-country-card]', {
        opacity: 0,
        y: 16,
        duration: 0.42,
        stagger: { amount: 0.55, from: 'start' },
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-countries-grid]',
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
      id="export"
      ref={sectionRef}
      aria-labelledby="export-heading"
      className="w-full bg-royal-red py-16 sm:py-20 lg:py-24 border-b border-[#B90B21] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Underline + Search Bar */}
        <div
          data-export-intro
          className="mx-auto max-w-[720px] text-center mb-10 sm:mb-12"
        >
          <h2
            id="export-heading"
            className="overflow-hidden font-display font-extrabold text-[42px] sm:text-[52px] lg:text-[60px] leading-[1.0] tracking-[0.01em] text-white uppercase"
          >
            <span data-export-title className="block">
              COUNTRIES WE EXPORT TO
            </span>
          </h2>

          <div
            data-export-line
            aria-hidden="true"
            className="mx-auto mt-3.5 h-[3.5px] w-14 bg-white"
          />

          <p
            data-export-desc
            className="mt-4 mx-auto font-body text-[15.5px] sm:text-[17px] leading-[1.6] text-white/95"
          >
            Connecting Indian Steel Excellence with Global Markets.
          </p>

          {/* Search Input matching Reference Layout */}
          <div data-export-search className="mt-7 mx-auto max-w-[380px]">
            <label htmlFor="export-country-search" className="sr-only">
              Search countries by name
            </label>
            <div className="relative flex items-center bg-white rounded-[8px] border border-white/90 shadow-[0_6px_18px_-6px_rgba(17,17,17,0.22)] focus-within:ring-2 focus-within:ring-royal-black">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="ml-4 h-4 w-4 shrink-0 text-royal-charcoal/70"
              >
                <path
                  d="M14.5 14.5L18 18M16 9.5C16 13.0899 13.0899 16 9.5 16C5.91015 16 3 13.0899 3 9.5C3 5.91015 5.91015 3 9.5 3C13.0899 3 16 5.91015 16 9.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                id="export-country-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search countries by name..."
                className="w-full bg-transparent px-3 py-3 font-body text-[14px] text-royal-black placeholder:text-royal-charcoal/65 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 35 Clean White Country Cards (Flag + Country Name) */}
        {filteredCountries.length > 0 ? (
          <div
            data-countries-grid
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
          >
            {filteredCountries.map((country) => (
              <div
                key={country.code}
                data-country-card
                className="group flex flex-col items-center justify-center rounded-[8px] bg-white px-4 py-5 border border-white/90 shadow-[0_6px_16px_-6px_rgba(17,17,17,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-royal-black/25 hover:shadow-[0_14px_24px_-8px_rgba(17,17,17,0.28)]"
              >
                <CountryFlag
                  code={country.code}
                  name={country.name}
                  className="block w-[54px] sm:w-[60px] aspect-[3/2] rounded-[3px] border border-black/15 transition-transform duration-200 group-hover:scale-[1.06]"
                />
                <p className="mt-3 font-body text-[14px] sm:text-[14.5px] font-bold leading-[1.3] text-royal-black text-center group-hover:text-royal-red transition-colors duration-150">
                  {country.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-[460px] rounded-[8px] bg-white px-6 py-8 text-center text-royal-black shadow-[0_6px_18px_-6px_rgba(17,17,17,0.22)]">
            <p className="font-body text-[15px] font-semibold">
              No countries matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 inline-flex items-center rounded-[4px] bg-royal-red px-4 py-2 font-body text-[13px] font-semibold text-white hover:bg-royal-red-hover transition-colors"
            >
              Show All {PROPOSED_EXPORT_COUNTRIES.length} Countries
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
