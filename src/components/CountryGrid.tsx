import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Globe2 } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { PUBLISHED_TOOLS } from '../data/tools';

interface CountryGridProps {
  selectedCountry: 'all' | CountrySlug;
  onSelectCountry?: (country: 'all' | CountrySlug) => void;
  rememberCountry?: boolean;
  onToggleRemember?: (enabled: boolean) => void;
  heading?: string;
  subtitle?: string;
  showResetButton?: boolean;
  navigateOnClick?: boolean;
}

export const CountryGrid: React.FC<CountryGridProps> = ({
  selectedCountry,
  onSelectCountry,
  rememberCountry = false,
  onToggleRemember,
  heading = 'Explore Shipping Tools by Country',
  subtitle = 'Select any of our 10 supported shipping markets to open localized currency, unit systems, volumetric divisors, and country-ready calculators.',
  showResetButton = true,
  navigateOnClick = true,
}) => {
  const countByCountry = (slug: CountrySlug) =>
    PUBLISHED_TOOLS.filter((t) => t.countries.includes(slug)).length;

  return (
    <section
      id="explore-countries"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-1.5 flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5" />
            <span>International Shipping Coverage · 10 Countries</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
            {heading}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-[15px] text-[#64748B] dark:text-[#94A3B8] mt-1.5 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onToggleRemember && (
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#102A43] dark:text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => onToggleRemember(e.target.checked)}
                className="w-4 h-4 rounded border-[#DCE7F1] accent-[#075985] cursor-pointer"
              />
              <span>Remember My Country</span>
            </label>
          )}
          {showResetButton && selectedCountry !== 'all' && onSelectCountry && (
            <button
              type="button"
              onClick={() => onSelectCountry('all')}
              className="px-3.5 py-2 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-white dark:bg-[#0F2133] hover:border-[#0284C7] text-xs font-semibold text-[#075985] dark:text-[#38BDF8] transition-colors cursor-pointer"
            >
              All Countries
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
        {COUNTRIES.map((country) => {
          const isSelected = selectedCountry === country.slug;
          const toolCount = countByCountry(country.slug);

          const cardContent = (
            <>
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <span className="text-2xl leading-none" aria-hidden="true">
                  {country.flag}
                </span>
                {isSelected ? (
                  <span
                    className="w-5 h-5 rounded-full bg-[#075985] text-white flex items-center justify-center shrink-0"
                    title="Selected country"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] tracking-wide">
                    {country.isoCode}
                  </span>
                )}
              </div>
              <div className="font-display font-bold text-sm sm:text-[15px] text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] transition-colors leading-snug">
                {country.name}
              </div>
              <div className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] mt-1">
                {country.currency} · {country.defaultWeightUnit}/{country.defaultDimUnit}
              </div>
              <div className="text-[11.5px] font-medium text-[#0284C7] dark:text-[#38BDF8] mt-2 pt-2 border-t border-[#DCE7F1]/80 dark:border-[#1E3A52]">
                {toolCount} tools
              </div>
            </>
          );

          const baseClass = `group rounded-2xl border p-4 transition-all duration-200 flex flex-col justify-between text-left ${
            isSelected
              ? 'bg-[#075985]/6 dark:bg-[#075985]/25 border-[#075985] dark:border-[#38BDF8] ring-1 ring-[#075985]/25 shadow-sm'
              : 'bg-white dark:bg-[#0F2133] border-[#DCE7F1] dark:border-[#1E3A52] hover:border-[#0284C7] dark:hover:border-[#38BDF8]/60 hover:shadow-md shadow-xs'
          }`;

          if (navigateOnClick) {
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                onClick={() => onSelectCountry?.(country.slug)}
                className={baseClass}
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <button
              key={country.slug}
              type="button"
              onClick={() => onSelectCountry?.(country.slug)}
              className={`${baseClass} cursor-pointer`}
            >
              {cardContent}
            </button>
          );
        })}
      </div>
    </section>
  );
};
