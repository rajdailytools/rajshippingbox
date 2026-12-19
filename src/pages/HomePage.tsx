import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Globe2,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { FEATURED_TOOLS, PUBLISHED_TOOLS, RECENT_TOOLS } from '../data/tools';
import { getSearchSuggestions } from '../utils/toolFilter';
import { CountryGrid } from '../components/CountryGrid';
import { ToolExplorer } from '../components/ToolExplorer';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCountryPreference } from '../hooks/useCountryPreference';

const HOME_FAQS = [
  {
    question: 'Are all RajShippingBox shipping and logistics tools free?',
    answer: `Yes. All ${PUBLISHED_TOOLS.length} shipping, courier, freight, weight, container, pallet, customs, warehouse, and planning tools on RajShippingBox are 100% free and run directly in your browser without registration.`,
  },
  {
    question: 'Which countries are supported on RajShippingBox.online?',
    answer:
      'All 32 calculators work internationally with dedicated localized country pages for 10 major markets: India, United States, United Kingdom, Canada, Australia, Germany, France, United Arab Emirates, Singapore, and Japan—each with tailored currency and unit cues.',
  },
  {
    question: 'Do the calculators pull live courier rates, customs duties, or FX rates?',
    answer:
      'No. To keep results transparent and accurate, calculators never invent live shipping tariffs, exchange rates, or customs rulings. You enter your quoted rates, duties, or bank FX rates and see exact formula breakdowns.',
  },
  {
    question: 'Where can I find detailed shipping tutorials or logistics guides?',
    answer:
      'RajShippingBox.online is strictly a tools-only utility platform built for speed and calculation workflows. Educational shipping guides and tutorials are published separately on RajShippingBox.info.',
  },
];

export const HomePage: React.FC = () => {
  const [heroQuery, setHeroQuery] = useState('');
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const { preferredCountry, setPreferredCountry, remember, setRemember } =
    useCountryPreference();
  const navigate = useNavigate();

  const quickMatches = useMemo(
    () => getSearchSuggestions(PUBLISHED_TOOLS, heroQuery, 6),
    [heroQuery],
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickMatches.length === 1) {
      navigate(`/tools/${quickMatches[0].slug}`);
      return;
    }
    const target = document.getElementById('all-shipping-tools');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="RajShippingBox – Free Shipping & Logistics Tools (32 Calculators · 10 Countries)"
        description={SITE_CONFIG.description}
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: `${SITE_CONFIG.domain}/`,
            description: SITE_CONFIG.description,
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.parentNetwork,
              founder: { '@type': 'Person', name: SITE_CONFIG.founder },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]}
      />

      {/* HERO SECTION — Exact RajToolBox centered architecture + Ocean Blue / Orange palette */}
      <section className="bg-white dark:bg-[#0F2133] border-b border-[#DCE7F1] dark:border-[#1E3A52]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#0284C7] dark:text-[#38BDF8] mb-4">
              {PUBLISHED_TOOLS.length} FREE TOOLS · 10 COUNTRIES · 100% IN-BROWSER
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-[clamp(2.15rem,4.6vw,3.6rem)] leading-[1.12] text-[#102A43] dark:text-white text-balance mb-5">
              Free Shipping &amp;{' '}
              <span className="bg-gradient-to-r from-[#075985] via-[#0284C7] to-[#F97316] bg-clip-text text-transparent">
                Logistics Tools
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] dark:text-[#94A3B8] leading-relaxed max-w-2xl mx-auto mb-8">
              {SITE_CONFIG.description}
            </p>

            {/* Centered Pill Global Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-7">
              <form
                onSubmit={handleHeroSearch}
                className="flex items-center bg-white dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] rounded-full shadow-md focus-within:ring-2 focus-within:ring-[#0284C7] p-1.5 pl-4 transition-shadow"
              >
                <Search className="w-5 h-5 text-[#0284C7] dark:text-[#38BDF8] shrink-0 mr-2.5" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search shipping calculators, courier tools, freight and delivery utilities..."
                  aria-label="Search shipping calculators, courier tools, freight and delivery utilities"
                  className="w-full bg-transparent text-sm sm:text-base text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none"
                />
                {heroQuery && (
                  <button
                    type="button"
                    onClick={() => setHeroQuery('')}
                    aria-label="Clear hero search"
                    className="p-2 text-[#64748B] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-2.5 rounded-full bg-[#075985] hover:bg-[#0C4A6E] text-white font-display font-semibold text-sm transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {heroQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#0F2133] border border-[#DCE7F1] dark:border-[#1E3A52] rounded-2xl shadow-xl z-20 text-left overflow-hidden">
                  {quickMatches.length === 0 ? (
                    <div className="px-4 py-3.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                      No matching shipping tools found for "{heroQuery.trim()}".
                    </div>
                  ) : (
                    quickMatches.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/tools/${tool.slug}`}
                        className="flex items-center justify-between px-4 py-3 hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] border-b last:border-b-0 border-[#DCE7F1]/70 dark:border-[#1E3A52] transition-colors"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="font-display font-semibold text-sm text-[#102A43] dark:text-white truncate">
                            {tool.name}
                          </div>
                          <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                            {tool.toolType} · {tool.filterCategories[0]}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
              <a
                href="#all-shipping-tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#075985] hover:bg-[#0C4A6E] text-white font-display font-semibold text-sm sm:text-base shadow-md shadow-[#075985]/20 transition-all whitespace-nowrap"
              >
                <span>Explore All {PUBLISHED_TOOLS.length} Tools</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#explore-countries"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] hover:border-[#F97316] text-[#102A43] dark:text-white font-display font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <Globe2 className="w-4 h-4 text-[#F97316]" />
                <span>Browse 10 Countries</span>
              </a>
            </div>
          </div>

          {/* 4-Item Trust Strip */}
          <div className="max-w-3xl mx-auto pt-7 pb-9 border-t border-[#DCE7F1] dark:border-[#1E3A52] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#102A43] dark:text-slate-200">
              <ShieldCheck className="w-5 h-5 text-[#16A34A] shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#102A43] dark:text-slate-200">
              <Zap className="w-5 h-5 text-[#F97316] shrink-0" />
              <span>Zero Login Needed</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#102A43] dark:text-slate-200">
              <Smartphone className="w-5 h-5 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#102A43] dark:text-slate-200">
              <Layers className="w-5 h-5 text-[#075985] dark:text-[#38BDF8] shrink-0" />
              <span>{PUBLISHED_TOOLS.length} Free Tools</span>
            </div>
          </div>

          {/* Responsive Hero Cargo Ship Visual Showcase */}
          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE7F1] dark:border-[#1E3A52] shadow-md aspect-[16/9] sm:aspect-[21/9]">
              <ResilientImage
                src={SITE_CONFIG.images.heroPort}
                alt="Modern cargo ship carrying stacked intermodal shipping containers at an international port with gantry cranes"
                fallbackTitle="Global Freight & Container Port Operations"
                priority
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/85 via-[#0B1726]/20 to-transparent flex items-end p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between w-full gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#FBBF24] mb-1">
                      RajShippingBox · {SITE_CONFIG.tagline}
                    </p>
                    <p className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                      International Calculators for Couriers, Freight Planners &amp; E-Commerce Teams
                    </p>
                  </div>
                  <Link
                    to="/tools/shipping-cost-calculator"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-display font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>Calculate Shipping Cost</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIBLE 10-COUNTRY INTERNATIONAL DISCOVERY GRID */}
      <CountryGrid
        selectedCountry={preferredCountry}
        onSelectCountry={setPreferredCountry}
        rememberCountry={remember}
        onToggleRemember={setRemember}
      />

      {/* FEATURED SHIPPING TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-1">
              Most Used Calculators
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              Featured Shipping Tools
            </h2>
          </div>
          <Link
            to="/shipping-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075985] dark:text-[#38BDF8] hover:text-[#F97316] transition-colors"
          >
            <span>Open Full Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_TOOLS.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Mobile-only 320x50 Banner */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <ResponsiveAdSlot variant="320x50" viewport="mobile" />
      </div>

      {/* BROWSE BY CORE CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-1">
            Organized Toolkit
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
            Browse by Category
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TOOL_CATEGORIES.map((cat) => {
            const count = PUBLISHED_TOOLS.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={cat.route}
                className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-5 hover:border-[#0284C7] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8]">
                    {cat.shortLabel}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] mt-1 mb-1.5 leading-snug">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-[#DCE7F1]/70 dark:border-[#1E3A52] flex items-center justify-between text-xs font-semibold text-[#075985] dark:text-[#38BDF8]">
                  <span>{count} tools</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ALL 32 SHIPPING & LOGISTICS TOOLS WITH COMBINED GLOBAL FILTERS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ToolExplorer
          heading={`All ${PUBLISHED_TOOLS.length} Shipping & Logistics Tools`}
          eyebrow="Advanced Search & Multi-Filter Explorer"
          initialCountry={remember ? preferredCountry : 'all'}
          onCountryChange={(c) => {
            if (remember) setPreferredCountry(c);
          }}
          bookmarkedSlugs={bookmarks}
          onToggleBookmark={toggleBookmark}
          showSavedToggle
        />
      </div>

      {/* RECENTLY ADDED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#F97316] mb-1 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Recently Added Tools</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              Newest Logistics Calculators &amp; Helpers
            </h2>
          </div>
          <Link
            to="/shipping-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075985] dark:text-[#38BDF8] hover:text-[#F97316] transition-colors"
          >
            <span>View all {PUBLISHED_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RECENT_TOOLS.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* VISUAL LOGISTICS SPECIALTY SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-7">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-1">
            Built For Every Freight Mode
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
            Air Cargo, Ocean Containers &amp; Fulfillment Operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/freight-tools"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.containerYard}
                alt="Organized international intermodal shipping container yard with navy, blue, and orange containers"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] mb-1.5">
                Ocean Freight, Pallets &amp; Containers
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Calculate LCL W/M freight costs, 20ft/40ft container loading counts, EUR/US pallet fits, and multi-carton CBM totals.
              </p>
            </div>
          </Link>

          <Link
            to="/weight-calculators"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.airFreight}
                alt="Commercial cargo freighter aircraft loading aluminum air cargo containers on an international tarmac"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] mb-1.5">
                Air Cargo &amp; Dimensional Weight
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Verify IATA 6000 and express 5000 volumetric weights, chargeable weight slabs, and metric-imperial dimension conversions.
              </p>
            </div>
          </Link>

          <Link
            to="/tools/order-fulfillment-cost-calculator"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.warehouse}
                alt="Modern fulfillment warehouse with neatly palletized corrugated shipping cartons and steel racking"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] mb-1.5">
                Warehouse, Packing &amp; Fulfillment
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Estimate 3PL storage, inventory holding cost, per-order fulfillment expenses, 4×6 shipping labels, and document checklists.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Adsterra Native Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdsterraNativeBanner />
      </div>

      {/* HOMEPAGE FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FaqAccordion faqs={HOME_FAQS} heading="Frequently Asked Questions" />
      </section>
    </>
  );
};
