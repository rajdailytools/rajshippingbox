import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe2 } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';

interface CountryGridProps {
  selectedCountry: 'all' | CountrySlug;
  onSelectCountry?: (country: 'all' | CountrySlug) => void;
  rememberCountry?: boolean;
  onToggleRemember?: (enabled: boolean) => void;
  heading?: string;
  subtitle?: string;
  showResetButton?: boolean;
  navigateOnClick?: boolean;
  compact?: boolean;
}

export const CountryGrid: React.FC<CountryGridProps> = ({
  selectedCountry,
  onSelectCountry,
  rememberCountry = false,
  onToggleRemember,
  heading = 'Explore Shipping Tools by Country',
  subtitle,
  showResetButton = true,
  navigateOnClick = true,
  compact = false,
}) => {
  return (
    <section
      id="explore-countries"
      className={compact ? 'scroll-mt-24' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-24'}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm shrink-0"
            style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)' }}
            aria-hidden="true"
          >
            <Globe2 className="w-4.5 h-4.5" />
          </span>
          <div>
            <h2 className="font-display text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#17113A] dark:text-white">
              {heading}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-purple-200/75 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onToggleRemember && (
            <label className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-purple-200/80 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => onToggleRemember(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-[#E9DDFB] accent-[#5B21B6] cursor-pointer"
              />
              <span>Remember country</span>
            </label>
          )}
          {showResetButton && selectedCountry !== 'all' && onSelectCountry && (
            <button
              type="button"
              onClick={() => onSelectCountry('all')}
              className="rounded-full border border-[#E9DDFB] bg-white px-3 py-1.5 text-xs font-bold text-[#5B21B6] hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:text-purple-200 cursor-pointer"
            >
              All Countries
            </button>
          )}
          <Link
            to="/shipping-tools"
            className="inline-flex items-center gap-1 rounded-full border border-[#E9DDFB] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#231246] dark:text-purple-200 dark:hover:bg-[#2D185B]"
          >
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Reference-matched compact rounded white flag tiles (10 across on md+, 5 across on mobile) */}
      <div className="grid grid-cols-5 md:grid-cols-10 gap-1.5 sm:gap-2.5">
        {COUNTRIES.map((country) => {
          const isSelected = selectedCountry === country.slug;

          const tileClass = `group relative flex flex-col items-center justify-center rounded-xl sm:rounded-2xl border px-1 py-2 sm:px-1.5 sm:py-3 text-center transition-all duration-200 min-w-0 ${
            isSelected
              ? 'border-[#FF7A18] bg-[#FFF5ED] shadow-[0_6px_16px_-6px_rgba(255,122,24,0.4)] ring-2 ring-[#FF7A18]/25 dark:border-[#FF7A18] dark:bg-[#2D1846]'
              : 'border-[#E9DDFB] bg-white shadow-[0_4px_14px_-8px_rgba(91,33,182,0.16)] hover:-translate-y-0.5 hover:border-[#C4B5FD] hover:shadow-[0_10px_20px_-8px_rgba(91,33,182,0.24)] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:hover:border-[#7C3AED]'
          }`;

          const inner = (
            <>
              {isSelected && (
                <span
                  className="absolute -right-1 -top-1 flex h-4 w-4 sm:h-4.5 sm:w-4.5 items-center justify-center rounded-full bg-[#FF7A18] text-white shadow"
                  aria-label="Selected"
                >
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" strokeWidth={3} />
                </span>
              )}
              <span
                className="text-xl min-[375px]:text-2xl sm:text-[28px] leading-none transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                {country.flag}
              </span>
              <span className="mt-1 sm:mt-1.5 w-full truncate font-display text-[9.5px] min-[375px]:text-[10.5px] sm:text-xs font-extrabold text-[#17113A] group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74]">
                {country.shortName}
              </span>
            </>
          );

          if (navigateOnClick) {
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                onClick={() => onSelectCountry?.(country.slug)}
                title={`${country.name} (${country.currency}) shipping tools`}
                className={tileClass}
              >
                {inner}
              </Link>
            );
          }

          return (
            <button
              key={country.slug}
              type="button"
              onClick={() => onSelectCountry?.(country.slug)}
              title={`${country.name} (${country.currency}) shipping tools`}
              className={`${tileClass} cursor-pointer`}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
};
