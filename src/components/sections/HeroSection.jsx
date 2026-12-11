import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HERO_SLIDES } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const AUTOPLAY_SECONDS = 4;

/**
 * Hero Section with a continuous 4-second GSAP-choreographed industrial slider.
 * Left content exits smoothly before the incoming slide's eyebrow, line-by-line
 * heading, description, specs, and CTAs enter in a coordinated timeline alongside
 * the right-side product image entering with a clip-path wipe from the right.
 */
export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const previousIndexRef = useRef(0);
  const hasMountedRef = useRef(false);
  const isExitingRef = useRef(false);

  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRefs = useRef([]);
  const progressRefs = useRef([]);
  const autoplayTweenRef = useRef(null);
  const exitTweenRef = useRef(null);
  const enterTlRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const transitionToSlide = useCallback(
    (targetIdx) => {
      const normalized = ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndexRef.current && !isExitingRef.current) return;

      if (autoplayTweenRef.current) {
        autoplayTweenRef.current.kill();
      }
      if (exitTweenRef.current) {
        exitTweenRef.current.kill();
      }
      if (enterTlRef.current) {
        enterTlRef.current.kill();
      }

      const commitNextSlide = () => {
        isExitingRef.current = false;
        previousIndexRef.current = activeIndexRef.current;
        activeIndexRef.current = normalized;
        setActiveIndex(normalized);
      };

      if (prefersReducedMotion || !contentRef.current) {
        commitNextSlide();
        return;
      }

      const exitTargets = contentRef.current.querySelectorAll('[data-hero-exit]');
      if (!exitTargets.length) {
        commitNextSlide();
        return;
      }

      isExitingRef.current = true;
      exitTweenRef.current = gsap.to(exitTargets, {
        opacity: 0,
        y: -10,
        duration: 0.22,
        stagger: 0.025,
        ease: 'power2.in',
        onComplete: commitNextSlide,
      });
    },
    [prefersReducedMotion, totalSlides]
  );

  const handleNext = useCallback(() => {
    transitionToSlide(activeIndexRef.current + 1);
  }, [transitionToSlide]);

  const handlePrev = useCallback(() => {
    transitionToSlide(activeIndexRef.current - 1);
  }, [transitionToSlide]);

  // Initial image stack & unmount cleanup
  useEffect(() => {
    const imgs = imageRefs.current;
    const bars = progressRefs.current;

    imgs.forEach((imgEl, idx) => {
      if (!imgEl) return;
      gsap.set(imgEl, {
        autoAlpha: idx === 0 ? 1 : 0,
        zIndex: idx === 0 ? 2 : 0,
        scale: 1,
        x: 0,
        clipPath: 'inset(0 0 0 0%)',
      });
    });

    return () => {
      if (autoplayTweenRef.current) autoplayTweenRef.current.kill();
      if (exitTweenRef.current) exitTweenRef.current.kill();
      if (enterTlRef.current) enterTlRef.current.kill();
      gsap.killTweensOf([...imgs, ...bars]);
      if (contentRef.current) {
        gsap.killTweensOf(contentRef.current.querySelectorAll('[data-hero-exit]'));
      }
    };
  }, []);

  // Sequenced slide entrance + non-pausing 4s autoplay progress bar
  useEffect(() => {
    activeIndexRef.current = activeIndex;
    const prevIdx = previousIndexRef.current;

    if (autoplayTweenRef.current) {
      autoplayTweenRef.current.kill();
    }
    if (enterTlRef.current) {
      enterTlRef.current.kill();
    }

    // 1. Reset and run continuous 4s progress indicator (never pauses on hover)
    progressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      gsap.killTweensOf(bar);
      gsap.set(bar, {
        scaleX: idx < activeIndex ? 1 : 0,
        transformOrigin: 'left center',
      });
    });

    const activeBar = progressRefs.current[activeIndex];
    if (activeBar) {
      autoplayTweenRef.current = gsap.fromTo(
        activeBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTOPLAY_SECONDS,
          ease: 'none',
          onComplete: () => {
            transitionToSlide(activeIndexRef.current + 1);
          },
        }
      );
    }

    // 2. Coordinated GSAP entrance timeline for text & right-side product image
    const incomingImg = imageRefs.current[activeIndex];
    const outgoingImg = prevIdx !== activeIndex ? imageRefs.current[prevIdx] : null;

    imageRefs.current.forEach((imgEl, idx) => {
      if (!imgEl) return;
      gsap.killTweensOf(imgEl);
      if (idx !== activeIndex && idx !== prevIdx) {
        gsap.set(imgEl, { autoAlpha: 0, zIndex: 0 });
      }
    });

    const tl = gsap.timeline();
    enterTlRef.current = tl;

    // Right-side product image reveal from the right (zero blank frames)
    if (hasMountedRef.current && incomingImg && prevIdx !== activeIndex) {
      if (outgoingImg) {
        gsap.set(outgoingImg, { zIndex: 1, autoAlpha: 1, scale: 1, x: 0, clipPath: 'inset(0 0 0 0%)' });
      }

      if (prefersReducedMotion) {
        gsap.set(incomingImg, { zIndex: 2, autoAlpha: 1, scale: 1, x: 0, clipPath: 'inset(0 0 0 0%)' });
        if (outgoingImg) {
          gsap.set(outgoingImg, { autoAlpha: 0, zIndex: 0 });
        }
      } else {
        if (outgoingImg) {
          tl.to(
            outgoingImg,
            {
              x: -24,
              scale: 0.985,
              duration: 0.85,
              ease: 'power3.out',
            },
            0
          );
        }

        tl.fromTo(
          incomingImg,
          {
            autoAlpha: 0,
            x: 56,
            scale: 1.06,
            clipPath: 'inset(0 0 0 100%)',
            zIndex: 2,
          },
          {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            clipPath: 'inset(0 0 0 0%)',
            duration: 1.05,
            ease: 'power3.out',
            onComplete: () => {
              if (outgoingImg) {
                gsap.set(outgoingImg, { autoAlpha: 0, zIndex: 0, x: 0, scale: 1 });
              }
            },
          },
          0
        );
      }
    }

    // Left-side sequenced content entrance
    if (contentRef.current) {
      const eyebrow = contentRef.current.querySelector('[data-hero-eyebrow]');
      const line1 = contentRef.current.querySelector('[data-hero-line-1]');
      const line2 = contentRef.current.querySelector('[data-hero-line-2]');
      const desc = contentRef.current.querySelector('[data-hero-desc]');
      const specs = contentRef.current.querySelectorAll('[data-hero-spec]');
      const ctas = contentRef.current.querySelectorAll('[data-hero-cta]');
      const exitContainers = contentRef.current.querySelectorAll('[data-hero-exit]');

      gsap.killTweensOf([eyebrow, line1, line2, desc, ...specs, ...ctas, ...exitContainers]);
      gsap.set(exitContainers, { opacity: 1, y: 0 });

      if (prefersReducedMotion) {
        gsap.set([eyebrow, line1, line2, desc, ...specs, ...ctas], {
          opacity: 1,
          x: 0,
          y: 0,
          yPercent: 0,
        });
      } else {
        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.42, ease: 'power3.out', clearProps: 'transform' },
            0.02
          );
        }
        if (line1) {
          tl.fromTo(
            line1,
            { opacity: 0, yPercent: 105 },
            { opacity: 1, yPercent: 0, duration: 0.52, ease: 'power4.out', clearProps: 'transform' },
            0.1
          );
        }
        if (line2) {
          tl.fromTo(
            line2,
            { opacity: 0, yPercent: 105 },
            { opacity: 1, yPercent: 0, duration: 0.54, ease: 'power4.out', clearProps: 'transform' },
            0.2
          );
        }
        if (desc) {
          tl.fromTo(
            desc,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform' },
            0.34
          );
        }
        if (specs.length) {
          tl.fromTo(
            specs,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
            },
            0.46
          );
        }
        if (ctas.length) {
          tl.fromTo(
            ctas,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.42,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.58
          );
        }
      }
    }

    hasMountedRef.current = true;
  }, [activeIndex, prefersReducedMotion, transitionToSlide]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Royal Steel Featured Product Showcase"
      className="relative w-full bg-white border-b border-[#DFE3E8] overflow-hidden"
    >
      {/* Subtle Architectural Contrast Panel on Right Half (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[44%] bg-[#F6F7F9] border-l border-[#E6E9EE]"
      />

      <div className="relative mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-6 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-8 xl:gap-12 pt-7 pb-7 sm:pt-9 sm:pb-9 lg:py-10 desktop:py-12">
          {/* LEFT COLUMN: Editorial Typography, Specs & CTAs */}
          <div
            ref={contentRef}
            className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center z-10"
          >
            {/* Level 3: Small Technical Eyebrow */}
            <div data-hero-exit className="mb-3.5 sm:mb-4">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[3px] w-8 bg-royal-red shrink-0" />
                <span className="font-body text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.16em] uppercase text-royal-charcoal">
                  {activeSlide.eyebrow}
                </span>
              </div>
            </div>

            {/* Level 1: Extra-Large Industrial Display H1 (Barlow Condensed Black, clamp) */}
            <h1
              data-hero-exit
              className="font-hero font-black [font-size:clamp(2.75rem,5.8vw,5.75rem)] leading-[0.92] tracking-[-0.01em] text-royal-black uppercase"
            >
              <span className="block overflow-hidden pb-1.5">
                <span data-hero-line-1 className="block">
                  {activeSlide.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span data-hero-line-2 className="block text-royal-red">
                  {activeSlide.headingLine2}
                </span>
              </span>
            </h1>

            {/* Level 2: Clean Manrope Supporting Copy */}
            <div data-hero-exit>
              <p
                data-hero-desc
                className="mt-3.5 sm:mt-4 font-body font-normal text-[16px] sm:text-[17.5px] desktop:text-[18.5px] leading-[1.65] text-royal-charcoal max-w-[500px]"
              >
                {activeSlide.description}
              </p>
            </div>

            {/* Level 3: Compact Technical Specification Labels */}
            <div data-hero-exit className="mt-5 flex flex-wrap items-center gap-2.5">
              <span
                data-hero-spec
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#DCE1E7] border-l-[3px] border-l-royal-red bg-[#F8F9FA] px-3 py-1.5 font-body text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] text-royal-black uppercase"
              >
                {activeSlide.specTag}
              </span>
              <span
                data-hero-spec
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#DCE1E7] bg-white px-3 py-1.5 font-body text-[11.5px] sm:text-[12px] font-medium tracking-[0.02em] text-royal-charcoal"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-royal-red shrink-0" />
                {activeSlide.gradesTag}
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div data-hero-exit className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                data-hero-cta
                href={activeSlide.primaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-royal-red border-b-[3px] border-b-royal-red-edge px-6 sm:px-7 py-3.5 font-body text-[15.5px] sm:text-[16.5px] font-semibold tracking-[0.01em] text-white transition-colors duration-200 hover:bg-royal-red-hover active:bg-royal-red-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 group"
              >
                <span>{activeSlide.primaryCta.label}</span>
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
                data-hero-cta
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-royal-charcoal-dark bg-white px-6 sm:px-7 py-3.5 font-body text-[15.5px] sm:text-[16.5px] font-semibold tracking-[0.01em] text-royal-charcoal-dark transition-colors duration-200 hover:bg-royal-charcoal-dark hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-charcoal-dark focus-visible:ring-offset-2"
              >
                <span>{activeSlide.secondaryCta.label}</span>
              </a>

              <a
                data-hero-cta
                href={COMPANY_INFO.catalogue.href}
                download={COMPANY_INFO.catalogue.fileName}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-royal-red/40 bg-[#FFF5F6] px-5 sm:px-6 py-3.5 font-body text-[15.5px] sm:text-[16.5px] font-semibold tracking-[0.01em] text-royal-red transition-colors duration-200 hover:bg-royal-red hover:text-white hover:border-royal-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2"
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

          {/* RIGHT COLUMN: Layered Industrial Product Photography Stage */}
          <div className="lg:col-span-6 xl:col-span-7 relative z-10">
            <div className="relative pl-0 pb-3 sm:pb-4 sm:pr-4">
              {/* Architectural Charcoal Backing Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-0 right-0 top-5 left-5 bg-royal-charcoal"
              />

              {/* Crisp 3:2 Commercial Product Frame */}
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#D4D9E0] bg-[#ECEFF3]">
                {HERO_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.id}
                    ref={(el) => {
                      imageRefs.current[idx] = el;
                    }}
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover select-none"
                  />
                ))}

                {/* Solid Black/Red Technical Plate (bottom-left) */}
                <div className="absolute bottom-2.5 left-2.5 sm:bottom-5 sm:left-5 z-10 inline-flex max-w-[calc(100%-20px)] items-center gap-2.5 sm:gap-3 bg-royal-black border-l-[4px] border-l-royal-red px-3 py-1.5 sm:px-4 sm:py-2.5 text-white">
                  <span className="font-body text-[12px] sm:text-[14px] font-bold tracking-[0.06em] text-royal-red shrink-0">
                    {activeSlide.number}
                  </span>
                  <span aria-hidden="true" className="h-3.5 w-px bg-white/25 shrink-0" />
                  <span className="font-body text-[11px] sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-white truncate">
                    {activeSlide.headingLine1} {activeSlide.headingLine2}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SLIDER CONTROL BAR: Counter, 4 Interactive Progress Tracks, Prev/Next */}
        <div className="border-t border-[#E5E8EC] py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Counter + Slide Indicators */}
          <div className="flex items-center gap-5 sm:gap-7 flex-1 min-w-0">
            <div className="shrink-0 font-body text-[14px] sm:text-[15px] tracking-[0.05em] tabular-nums">
              <span className="font-bold text-royal-black">{activeSlide.number}</span>
              <span className="mx-1.5 text-[#9AA2AC]">/</span>
              <span className="font-medium text-[#6B7280]">0{totalSlides}</span>
            </div>

            <div
              role="tablist"
              aria-label="Hero product slides"
              className="grid grid-cols-4 gap-2.5 sm:gap-4 flex-1 max-w-[760px]"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${slide.number}: ${slide.headingLine1} ${slide.headingLine2}`}
                    onClick={() => transitionToSlide(idx)}
                    className="group text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2 rounded-[2px]"
                  >
                    <div className="hidden md:flex items-center justify-between mb-1.5">
                      <span
                        className={`font-body text-[12.5px] font-semibold truncate transition-colors duration-150 ${
                          isSelected
                            ? 'text-royal-black'
                            : 'text-[#6B7280] group-hover:text-royal-charcoal-dark'
                        }`}
                      >
                        {slide.number} · {slide.shortTitle}
                      </span>
                    </div>
                    <div className="relative h-[3px] w-full bg-[#E2E6EB] overflow-hidden">
                      <div
                        ref={(el) => {
                          progressRefs.current[idx] = el;
                        }}
                        className="absolute inset-0 bg-royal-red origin-left"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accessible Prev / Next Arrow Controls */}
          <div className="flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#D4D9E0] bg-white text-royal-charcoal-dark transition-colors duration-200 hover:border-royal-red hover:bg-royal-red hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#D4D9E0] bg-white text-royal-charcoal-dark transition-colors duration-200 hover:border-royal-red hover:bg-royal-red hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-red focus-visible:ring-offset-2"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
