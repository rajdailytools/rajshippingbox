import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_SLUG, type CountrySlug } from '../data/countries';
import {
  FILTER_CATEGORIES,
  PACKAGE_TYPES,
  TOOL_TYPES,
  TRANSPORT_MODES,
  type FilterCategory,
  type PackageType,
  type ToolType,
  type TransportMode,
} from '../data/siteConfig';
import { PUBLISHED_TOOLS, type ToolDefinition } from '../data/tools';
import {
  countActiveFilters,
  DEFAULT_FILTER_STATE,
  filterAndSortTools,
  getSearchSuggestions,
  type SortOption,
  type ToolFilterState,
} from '../utils/toolFilter';
import { ToolCard } from './ToolCard';

interface ToolExplorerProps {
  baseTools?: ToolDefinition[];
  initialCountry?: 'all' | CountrySlug;
  initialFilterCategory?: 'all' | FilterCategory;
  lockCountry?: boolean;
  externalQuery?: string;
  onCountryChange?: (country: 'all' | CountrySlug) => void;
  bookmarkedSlugs: string[];
  onToggleBookmark: (slug: string) => void;
  showSavedToggle?: boolean;
  sectionId?: string;
  heading?: string;
  eyebrow?: string;
}

const SELECT_CLASS =
  'w-full rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] px-3 py-2.5 text-sm text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]';

export const ToolExplorer: React.FC<ToolExplorerProps> = ({
  baseTools = PUBLISHED_TOOLS,
  initialCountry = 'all',
  initialFilterCategory = 'all',
  lockCountry = false,
  onCountryChange,
  bookmarkedSlugs,
  onToggleBookmark,
  showSavedToggle = false,
  sectionId = 'all-shipping-tools',
  heading,
  eyebrow = 'Global Search & Combined Filters',
}) => {
  const [filters, setFilters] = useState<ToolFilterState>({
    ...DEFAULT_FILTER_STATE,
    country: initialCountry,
    filterCategory: initialFilterCategory,
  });
  const [savedOnly, setSavedOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const blurTimeout = useRef<number | null>(null);

  // Keep locked country synchronized if route changes between /country/:slug pages
  React.useEffect(() => {
    if (lockCountry) {
      setFilters((prev) => ({ ...prev, country: initialCountry }));
    }
  }, [initialCountry, lockCountry]);

  const results = useMemo(() => {
    const filtered = filterAndSortTools(baseTools, filters);
    if (!savedOnly) return filtered;
    return filtered.filter((t) => bookmarkedSlugs.includes(t.slug));
  }, [baseTools, filters, savedOnly, bookmarkedSlugs]);

  const suggestions = useMemo(
    () => getSearchSuggestions(baseTools, filters.query, 6),
    [baseTools, filters.query],
  );

  const activeFilterCount = countActiveFilters(
    lockCountry ? { ...filters, country: 'all' } : filters,
  ) + (savedOnly ? 1 : 0);

  const updateFilter = <K extends keyof ToolFilterState>(
    key: K,
    value: ToolFilterState[K],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    if (key === 'country' && onCountryChange) {
      onCountryChange(value as 'all' | CountrySlug);
    }
  };

  const clearAll = () => {
    setFilters({
      ...DEFAULT_FILTER_STATE,
      country: lockCountry ? initialCountry : 'all',
    });
    setSavedOnly(false);
    if (!lockCountry && onCountryChange) {
      onCountryChange('all');
    }
  };

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.query.trim()) {
    activeChips.push({
      label: `Search: "${filters.query.trim()}"`,
      onRemove: () => updateFilter('query', ''),
    });
  }
  if (!lockCountry && filters.country !== 'all') {
    const c = COUNTRY_BY_SLUG[filters.country];
    activeChips.push({
      label: `${c.flag} ${c.name}`,
      onRemove: () => updateFilter('country', 'all'),
    });
  }
  if (filters.filterCategory !== 'all') {
    activeChips.push({
      label: filters.filterCategory,
      onRemove: () => updateFilter('filterCategory', 'all'),
    });
  }
  if (filters.transportMode !== 'all') {
    activeChips.push({
      label: `Mode: ${filters.transportMode}`,
      onRemove: () => updateFilter('transportMode', 'all'),
    });
  }
  if (filters.toolType !== 'All Tools') {
    activeChips.push({
      label: `Type: ${filters.toolType}`,
      onRemove: () => updateFilter('toolType', 'All Tools'),
    });
  }
  if (filters.packageType !== 'all') {
    activeChips.push({
      label: `Package: ${filters.packageType}`,
      onRemove: () => updateFilter('packageType', 'all'),
    });
  }
  if (savedOnly) {
    activeChips.push({
      label: 'Bookmarked Only',
      onRemove: () => setSavedOnly(false),
    });
  }

  return (
    <section id={sectionId} className="scroll-mt-20 space-y-6">
      {/* Header Row */}
      {heading && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-1">
              {eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              {heading}
            </h2>
          </div>
          <p className="text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
            Showing <strong className="text-[#102A43] dark:text-white">{results.length}</strong>{' '}
            {results.length === 1 ? 'tool' : 'tools'}
            {results.length !== baseTools.length ? ` of ${baseTools.length}` : ''}
          </p>
        </div>
      )}

      {/* Search + Combined Filter Card */}
      <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Instant Global Search with Autocomplete */}
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-[#0284C7] dark:text-[#38BDF8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={filters.query}
              onFocus={() => {
                if (blurTimeout.current) window.clearTimeout(blurTimeout.current);
                setSearchFocused(true);
              }}
              onBlur={() => {
                blurTimeout.current = window.setTimeout(() => setSearchFocused(false), 180);
              }}
              onChange={(e) => updateFilter('query', e.target.value)}
              placeholder="Search shipping calculators, courier tools, freight and delivery utilities..."
              aria-label="Filter shipping tools"
              className="w-full rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] pl-10 pr-10 py-2.5 text-sm text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => updateFilter('query', '')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#64748B] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {searchFocused && filters.query.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-[#0F2133] border border-[#DCE7F1] dark:border-[#1E3A52] rounded-xl shadow-xl z-20 overflow-hidden">
                {suggestions.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    No matching shipping tools for "{filters.query.trim()}".
                  </div>
                ) : (
                  suggestions.map((tool) => (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] border-b last:border-b-0 border-[#DCE7F1]/70 dark:border-[#1E3A52] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[#102A43] dark:text-white truncate">
                          {tool.name}
                        </div>
                        <div className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] truncate">
                          {tool.toolType} · {tool.filterCategories[0]}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Sort + Mobile Filter Toggle + Optional Saved */}
          <div className="flex items-center gap-2 shrink-0">
            <select
              aria-label="Sort tools"
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as SortOption)}
              className="rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] px-3 py-2.5 text-sm font-medium text-[#102A43] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              <option value="relevant">Sort: Most Relevant</option>
              <option value="recent">Sort: Recently Added</option>
              <option value="alpha">Sort: Alphabetical</option>
            </select>

            {showSavedToggle && (
              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  savedOnly
                    ? 'bg-[#FBBF24] border-[#FBBF24] text-[#102A43]'
                    : 'bg-[#F1F7FC] dark:bg-[#0B1726] border-[#DCE7F1] dark:border-[#1E3A52] text-[#102A43] dark:text-slate-200 hover:border-[#F97316]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${savedOnly ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">Saved</span>
                <span>({bookmarkedSlugs.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#075985] text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Combined Facet Dropdowns — Always visible on lg+, collapsible on mobile */}
        <div
          className={`${mobileFiltersOpen ? 'grid' : 'hidden lg:grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1`}
        >
          {!lockCountry && (
            <div>
              <label
                htmlFor={`${sectionId}-country`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1"
              >
                Country
              </label>
              <select
                id={`${sectionId}-country`}
                value={filters.country}
                onChange={(e) =>
                  updateFilter('country', e.target.value as 'all' | CountrySlug)
                }
                className={SELECT_CLASS}
              >
                <option value="all">All Countries (10)</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor={`${sectionId}-category`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1"
            >
              Category
            </label>
            <select
              id={`${sectionId}-category`}
              value={filters.filterCategory}
              onChange={(e) =>
                updateFilter('filterCategory', e.target.value as 'all' | FilterCategory)
              }
              className={SELECT_CLASS}
            >
              <option value="all">All Categories (12)</option>
              {FILTER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${sectionId}-mode`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1"
            >
              Transport Mode
            </label>
            <select
              id={`${sectionId}-mode`}
              value={filters.transportMode}
              onChange={(e) =>
                updateFilter('transportMode', e.target.value as 'all' | TransportMode)
              }
              className={SELECT_CLASS}
            >
              <option value="all">All Modes</option>
              {TRANSPORT_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${sectionId}-type`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1"
            >
              Tool Type
            </label>
            <select
              id={`${sectionId}-type`}
              value={filters.toolType}
              onChange={(e) =>
                updateFilter('toolType', e.target.value as 'All Tools' | ToolType)
              }
              className={SELECT_CLASS}
            >
              {TOOL_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${sectionId}-package`}
              className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1"
            >
              Package Type
            </label>
            <select
              id={`${sectionId}-package`}
              value={filters.packageType}
              onChange={(e) =>
                updateFilter('packageType', e.target.value as 'all' | PackageType)
              }
              className={SELECT_CLASS}
            >
              <option value="all">All Package Types</option>
              {PACKAGE_TYPES.map((pkg) => (
                <option key={pkg} value={pkg}>
                  {pkg}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter Indicators + Clear All */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DCE7F1]/80 dark:border-[#1E3A52]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span>
              <strong className="text-[#102A43] dark:text-white">{results.length}</strong>{' '}
              matching {results.length === 1 ? 'tool' : 'tools'}
            </span>
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#075985]/10 dark:bg-[#0284C7]/20 text-[#075985] dark:text-[#38BDF8] font-medium hover:bg-[#075985]/20 transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] hover:text-[#EA580C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid / Empty State */}
      {results.length === 0 ? (
        <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-10 text-center space-y-3">
          <p className="font-display font-bold text-lg text-[#102A43] dark:text-white">
            No matching shipping tools found
          </p>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8] max-w-md mx-auto">
            {savedOnly
              ? 'You have not bookmarked any tools matching these filters yet. Click the bookmark icon on any tool card to save it.'
              : 'Try broadening your search keyword or clearing one of the active category, transport mode, or package type filters.'}
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#075985] hover:bg-[#0C4A6E] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={bookmarkedSlugs.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  );
};
