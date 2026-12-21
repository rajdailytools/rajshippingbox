import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { MAIN_CATEGORIES } from '../data/categories';
import { getCategoryToolCount } from '../data/tools';
import { CategoryOrb3D } from './CircularBadge3D';

export const CircularCategoryCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const categoriesWithCounts = useMemo(
    () =>
      MAIN_CATEGORIES.map((cat) => ({
        ...cat,
        count: getCategoryToolCount(cat.slug),
      })),
    [],
  );

  // Double the list for seamless infinite looping
  const loopedItems = useMemo(
    () => [
      ...categoriesWithCounts.map((c) => ({ ...c, loopKey: `a-${c.slug}` })),
      ...categoriesWithCounts.map((c) => ({ ...c, loopKey: `b-${c.slug}` })),
    ],
    [categoriesWithCounts],
  );

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Update active pagination dot based on scroll position
  const syncActiveDot = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    const norm = ((el.scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const ratio = norm / halfWidth;
    const dotCount = 5;
    setActiveDot(Math.min(dotCount - 1, Math.floor(ratio * dotCount)));
  }, []);

  // Gentle infinite auto-scroll via requestAnimationFrame
  useEffect(() => {
    if (!isAutoPlaying || reducedMotion) return;

    const speedPxPerSec = 36;

    const tick = (ts: number) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = Math.min(64, ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      const el = scrollRef.current;
      if (el && !isPausedRef.current && !isDraggingRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
          syncActiveDot();
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    lastTsRef.current = 0;
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [isAutoPlaying, reducedMotion, syncActiveDot]);

  const pauseTemporarily = useCallback((ms = 2600) => {
    isPausedRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
    }, ms);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleStep = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    const halfWidth = el.scrollWidth / 2;
    const step = Math.min(340, Math.max(175, el.clientWidth * 0.55));
    let target = el.scrollLeft + dir * step;
    if (halfWidth > 0) {
      if (target < 0) el.scrollLeft += halfWidth;
      if (target >= halfWidth * 1.5) el.scrollLeft -= halfWidth;
    }
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
    window.setTimeout(syncActiveDot, 360);
  };

  const handleDotClick = (dotIndex: number) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    const halfWidth = el.scrollWidth / 2;
    el.scrollTo({
      left: (dotIndex / 5) * halfWidth,
      behavior: 'smooth',
    });
    setActiveDot(dotIndex);
  };

  // Drag-to-scroll for mouse users
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    isPausedRef.current = true;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) didDragRef.current = true;
    const halfWidth = el.scrollWidth / 2;
    let next = dragStartScrollRef.current - dx;
    if (halfWidth > 0) {
      if (next < 0) next += halfWidth;
      if (next >= halfWidth) next -= halfWidth;
    }
    el.scrollLeft = next;
    syncActiveDot();
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    pauseTemporarily(1800);
  };

  return (
    <section
      aria-labelledby="popular-categories-heading"
      className="relative"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
        setHoveredSlug(null);
      }}
      onFocusCapture={() => {
        isPausedRef.current = true;
      }}
      onBlurCapture={() => {
        isPausedRef.current = false;
      }}
    >
      {/* Section Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-sm"
            style={{ background: 'linear-gradient(135deg, #FF9E3D 0%, #EA580C 100%)' }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
              <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" fill="#FEF08A" />
              <path d="M12 12L21 7V17L12 22V12Z" fill="#EA580C" />
              <path d="M12 12L3 7V17L12 22V12Z" fill="#FF7A18" />
            </svg>
          </span>
          <div>
            <h2
              id="popular-categories-heading"
              className="font-display text-lg font-extrabold tracking-tight text-[#17113A] dark:text-white sm:text-xl md:text-2xl"
            >
              Popular Shipping Tool Categories
            </h2>
            <p className="hidden text-xs text-[#64748B] dark:text-purple-200/75 sm:block">
              Explore all 15 shipping, freight, customs &amp; logistics categories — swipe or click any circle
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause category auto-scroll' : 'Resume category auto-scroll'}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-[#E9DDFB] bg-white text-[#5B21B6] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:text-purple-200 sm:inline-flex"
            >
              {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          )}
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 rounded-full border border-[#E9DDFB] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#231246] dark:text-purple-200 dark:hover:bg-[#2D185B]"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Desktop Prev / Next Arrows */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Scroll categories left"
          className="hidden lg:inline-flex absolute -left-4 top-[42%] z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9DDFB] bg-white text-[#5B21B6] shadow-[0_8px_20px_rgba(91,33,182,0.16)] transition-all hover:scale-105 hover:bg-[#5B21B6] hover:text-white dark:border-[#331D5E] dark:bg-[#1A0E33] dark:text-purple-200 dark:hover:bg-[#7C3AED]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Scroll categories right"
          className="hidden lg:inline-flex absolute -right-4 top-[42%] z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9DDFB] bg-white text-[#5B21B6] shadow-[0_8px_20px_rgba(91,33,182,0.16)] transition-all hover:scale-105 hover:bg-[#5B21B6] hover:text-white dark:border-[#331D5E] dark:bg-[#1A0E33] dark:text-purple-200 dark:hover:bg-[#7C3AED]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          onScroll={syncActiveDot}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onTouchStart={() => pauseTemporarily(3600)}
          className="rsb-no-scrollbar flex cursor-grab gap-4 overflow-x-auto px-2 py-4 active:cursor-grabbing sm:gap-6 sm:px-4"
        >
          {loopedItems.map((cat) => {
            const isHovered = hoveredSlug === cat.slug;
            return (
              <Link
                key={cat.loopKey}
                to={`/category/${cat.slug}`}
                onClick={(e) => {
                  if (didDragRef.current) {
                    e.preventDefault();
                    didDragRef.current = false;
                  }
                }}
                onMouseEnter={() => setHoveredSlug(cat.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                draggable={false}
                className="group flex w-[134px] shrink-0 flex-col items-center text-center transition-transform duration-300 sm:w-[152px]"
              >
                <div className="mb-2.5">
                  <CategoryOrb3D
                    category={cat}
                    size="lg"
                    active={isHovered}
                    countLabel={`${cat.count} Tools`}
                  />
                </div>
                <span className="font-display text-[13px] font-extrabold leading-snug text-[#17113A] transition-colors group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74] sm:text-sm">
                  {cat.shortName}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#64748B] dark:text-purple-200/70">
                  {cat.count} published {cat.count === 1 ? 'tool' : 'tools'}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Left/Right Soft Edge Fade */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FAF8FF] to-transparent dark:from-[#100722]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FAF8FF] to-transparent dark:from-[#100722]"
          aria-hidden="true"
        />
      </div>

      {/* Pagination Dots */}
      <div className="mt-1 flex items-center justify-center gap-2" role="tablist" aria-label="Category carousel slides">
        {[0, 1, 2, 3, 4].map((dot) => {
          const active = dot === activeDot;
          return (
            <button
              key={dot}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Jump to category group ${dot + 1} of 5`}
              onClick={() => handleDotClick(dot)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active
                  ? 'w-7 bg-gradient-to-r from-[#5B21B6] to-[#FF7A18] shadow-sm'
                  : 'w-2.5 bg-[#D8C8F5] hover:bg-[#B79CED] dark:bg-[#331D5E] dark:hover:bg-[#5B21B6]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
