import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { MAIN_CATEGORIES } from '../data/categories';
import { PUBLISHED_TOOLS, getCategoryToolCount } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryOrb3D } from '../components/CircularBadge3D';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export const CategoriesPage: React.FC = () => {
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'All 15 Shipping & Logistics Tool Categories | RajShippingBox',
    description:
      'Browse all 15 shipping, freight, import-export, cargo, container, courier, volumetric weight, customs, warehouse, port, air, road, and business profit tool categories.',
    canonicalPath: '/categories',
  });

  const categoriesWithCounts = useMemo(
    () =>
      MAIN_CATEGORIES.map((cat) => ({
        ...cat,
        count: getCategoryToolCount(cat.slug),
      })),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoriesWithCounts;
    return categoriesWithCounts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }, [categoriesWithCounts, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All 15 Categories' },
        ]}
      />

      {/* Hero Header */}
      <section className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-white via-[#F6F0FF] to-[#FFF4EB] dark:from-[#1A0E33] dark:via-[#211044] dark:to-[#241335] p-6 sm:p-9 shadow-[0_12px_32px_-16px_rgba(91,33,182,0.2)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#5B21B6] to-[#FF7A18] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              15 Categories · {PUBLISHED_TOOLS.length} Free Tools
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17113A] dark:text-white">
              Shipping &amp; Logistics Tool Categories
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-purple-100/80 leading-relaxed">
              Choose any circular 3D category below to explore dedicated browser-based calculators,
              converters, planners, and estimators with zero login required.
            </p>
          </div>

          {/* Search Categories */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4.5 h-4.5 text-[#5B21B6] dark:text-[#A78BFA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 15 categories..."
              aria-label="Search tool categories"
              className="w-full rounded-full border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#120826] pl-11 pr-10 py-3 text-sm text-[#17113A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear category search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#64748B] hover:text-[#17113A] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Circular 3D 15-Category Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-12 text-center space-y-3">
          <p className="font-display text-lg font-extrabold text-[#17113A] dark:text-white">
            No categories matched "{query}"
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="rounded-full bg-[#5B21B6] px-5 py-2.5 text-sm font-bold text-white cursor-pointer hover:bg-[#4C1D95]"
          >
            Show All 15 Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {filtered.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group flex h-full flex-col items-center rounded-3xl border border-[#E9DDFB] bg-white p-5 text-center shadow-[0_8px_24px_-12px_rgba(91,33,182,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C4B5FD] hover:shadow-[0_16px_34px_-14px_rgba(91,33,182,0.26)] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:hover:border-[#7C3AED]"
            >
              <div className="mb-3.5">
                <CategoryOrb3D
                  category={cat}
                  size="lg"
                  countLabel={`${cat.count} Tools`}
                />
              </div>
              <h2 className="font-display text-sm sm:text-[15px] font-extrabold leading-snug text-[#17113A] group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74]">
                {cat.name}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B] dark:text-purple-200/75">
                {cat.description}
              </p>
              <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#5B21B6] group-hover:text-[#FF7A18] dark:text-[#C4B5FD]">
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      )}

      <AdsterraNativeBanner />
    </div>
  );
};
