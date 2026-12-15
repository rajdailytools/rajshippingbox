import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES, type ToolCategoryId } from '../data/siteConfig';
import { FEATURED_TOOLS, TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useBookmarks } from '../hooks/useBookmarks';

const HOME_FAQS = [
  {
    question: 'Are all RajShippingBox calculators free to use?',
    answer:
      'Yes. All 18 shipping, freight, weight, container, customs, and packaging tools on RajShippingBox are 100% free and run directly in your browser without registration.',
  },
  {
    question: 'Do my shipment details or label addresses get uploaded to a server?',
    answer:
      'No. Calculations, shipping label previews, and saved tracking lists run privately inside your browser. Bookmarks and tracking organizer entries stay strictly in your device’s local storage.',
  },
  {
    question: 'Are shipping cost and customs duty results official carrier quotes?',
    answer:
      'No. All calculators provide transparent estimates based on the dimensions, weights, and user-entered tariff rates you supply. Final charges depend on your carrier, route, customs authorities, and service contract.',
  },
  {
    question: 'How is RajShippingBox connected to RajToolBox?',
    answer:
      'RajShippingBox is a dedicated shipping and logistics utility website within the RajToolBox Network, founded by Raj Singh Sengar, preserving RajToolBox’s clean speed-first design architecture.',
  },
];

export const HomePage: React.FC = () => {
  const [heroQuery, setHeroQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'saved' | ToolCategoryId>('all');
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const navigate = useNavigate();

  const quickMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryTag.toLowerCase().includes(q),
    ).slice(0, 5);
  }, [heroQuery]);

  const filteredTools = useMemo(() => {
    let base = TOOLS;
    if (activeTab === 'saved') {
      base = TOOLS.filter((t) => bookmarks.includes(t.slug));
    } else if (activeTab !== 'all') {
      base = TOOLS.filter((t) => t.category === activeTab);
    }
    const q = heroQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryTag.toLowerCase().includes(q),
    );
  }, [activeTab, bookmarks, heroQuery]);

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
        title="RajShippingBox – Shipping & Logistics Calculators and Tools"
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

      {/* HERO SECTION — Exact RajToolBox centered architecture + requested cargo ship visual */}
      <section className="bg-white dark:bg-[#0B1B2B] border-b border-[#DCE6EE] dark:border-[#1E3A52]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-3xl mx-auto text-center">
            {/* Eyebrow mirroring RajToolBox Screenshot 1 */}
            <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-4">
              CLIENT-SIDE SHIPPING & LOGISTICS UTILITIES
            </p>

            {/* Headline preserving RajToolBox two-tone typographic hierarchy */}
            <h1 className="font-display font-extrabold tracking-tight text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.12] text-[#102A43] dark:text-white text-balance mb-5">
              Shipping &amp; Logistics{' '}
              <span className="bg-gradient-to-r from-[#0F766E] via-[#0E7490] to-[#F59E0B] bg-clip-text text-transparent">
                Calculators and Tools.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] dark:text-[#94A3B8] leading-relaxed max-w-2xl mx-auto mb-8">
              {SITE_CONFIG.description}
            </p>

            {/* Centered Pill Search Bar matching RajToolBox Screenshot 1 */}
            <div className="relative max-w-xl mx-auto mb-7">
              <form
                onSubmit={handleHeroSearch}
                className="flex items-center bg-white dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52] rounded-full shadow-md focus-within:ring-2 focus-within:ring-[#0F766E] p-1.5 pl-4 transition-shadow"
              >
                <Search className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mr-2.5" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search 18 free shipping & logistics tools..."
                  aria-label="Search shipping and logistics tools"
                  className="w-full bg-transparent text-sm sm:text-base text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-2.5 rounded-full bg-[#0F766E] hover:bg-[#0D655E] text-white font-display font-semibold text-sm transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {quickMatches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#0F2133] border border-[#DCE6EE] dark:border-[#1E3A52] rounded-2xl shadow-xl z-20 text-left overflow-hidden">
                  {quickMatches.map((tool) => (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between px-4 py-3 hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] border-b last:border-b-0 border-[#DCE6EE]/60 dark:border-[#1E3A52] transition-colors"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="font-display font-semibold text-sm text-[#172B3A] dark:text-white truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {tool.description}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0F766E] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs preserving RajToolBox button stack */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
              <a
                href="#all-shipping-tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-display font-semibold text-sm sm:text-base shadow-md shadow-[#0F766E]/20 transition-all whitespace-nowrap"
              >
                <span>Explore Shipping Tools (18)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/tools/shipping-cost-calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#0F2133] border border-[#DCE6EE] dark:border-[#1E3A52] hover:border-[#F59E0B] text-[#102A43] dark:text-white font-display font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <span>Calculate Shipping Cost</span>
              </Link>
            </div>
          </div>

          {/* 4-Item Trust Strip mirroring RajToolBox Screenshot 1 */}
          <div className="max-w-3xl mx-auto pt-7 pb-9 border-t border-[#DCE6EE] dark:border-[#1E3A52] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#172B3A] dark:text-slate-200">
              <ShieldCheck className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#172B3A] dark:text-slate-200">
              <Zap className="w-5 h-5 text-[#F59E0B] shrink-0" />
              <span>Zero Waiting Time</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#172B3A] dark:text-slate-200">
              <Smartphone className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#172B3A] dark:text-slate-200">
              <Layers className="w-5 h-5 text-[#102A43] dark:text-[#38BDF8] shrink-0" />
              <span>18 Shipping Tools</span>
            </div>
          </div>

          {/* Responsive Hero Cargo Ship Visual Showcase */}
          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE6EE] dark:border-[#1E3A52] shadow-md aspect-[16/9] sm:aspect-[21/9]">
              <ResilientImage
                src={SITE_CONFIG.images.heroPort}
                alt="Modern cargo ship carrying stacked intermodal shipping containers at an international port with gantry cranes"
                fallbackTitle="Global Freight & Container Port Operations"
                priority
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081522]/80 via-[#081522]/20 to-transparent flex items-end p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between w-full gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#FCD34D] mb-1">
                      RajShippingBox · {SITE_CONFIG.tagline}
                    </p>
                    <p className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                      Built for Importers, Exporters, Freight Planners &amp; E-Commerce Teams
                    </p>
                  </div>
                  <Link
                    to="/tools/cbm-calculator"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#102A43] font-display font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>Open CBM Calculator</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SHIPPING TOOLS (4 Requested Featured Tools) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-1">
              Most Used Calculators
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              Featured Shipping Tools
            </h2>
          </div>
          <Link
            to="/shipping-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#F59E0B] transition-colors"
          >
            <span>Browse all categories</span>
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

      {/* Mobile-only 320x50 Banner between Featured Tools and All Tools */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <ResponsiveAdSlot variant="320x50" viewport="mobile" />
      </div>

      {/* ALL 18 SHIPPING & LOGISTICS TOOLS WITH CATEGORY FILTER TABS */}
      <section
        id="all-shipping-tools"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-1">
              Complete Toolkit
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              All 18 Shipping &amp; Logistics Tools
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white dark:bg-[#0F2133] border border-[#DCE6EE] dark:border-[#1E3A52]">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#102A43] text-white dark:bg-[#0F766E]'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
              }`}
            >
              All Tools (18)
            </button>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-[#102A43] text-white dark:bg-[#0F766E]'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                }`}
              >
                {cat.shortLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-[#F59E0B] text-[#102A43]'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({bookmarks.length})</span>
            </button>
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-10 text-center">
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mb-3">
              {activeTab === 'saved'
                ? 'You have not bookmarked any tools yet. Click the bookmark icon on any tool card to save it here.'
                : 'No tools matched your search filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setHeroQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
            >
              Show All 18 Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}
      </section>

      {/* VISUAL LOGISTICS SPECIALTY SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-7">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-1">
            Built For Every Freight Mode
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
            Air Cargo, Ocean Containers &amp; Fulfillment Operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/freight-tools"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.containerYard}
                alt="Organized international intermodal shipping container yard with navy, teal, and orange containers"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-1.5">
                Ocean Freight &amp; Container Planning
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Calculate LCL W/M freight costs, 20ft/40ft container loading counts, and multi-carton CBM totals.
              </p>
            </div>
          </Link>

          <Link
            to="/weight-calculators"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.airFreight}
                alt="Commercial cargo freighter aircraft loading aluminum air cargo containers on an international tarmac"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-1.5">
                Air Cargo &amp; Dimensional Weight
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Verify IATA 6000 and express 5000 volumetric weights, chargeable weight slabs, and metric-imperial conversions.
              </p>
            </div>
          </Link>

          <Link
            to="/tools/packaging-size-calculator"
            className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={SITE_CONFIG.images.warehouse}
                alt="Modern fulfillment warehouse with neatly palletized corrugated shipping cartons and steel racking"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-1.5">
                E-Commerce Packing &amp; Dispatch
              </h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Right-size shipping boxes, print 4×6 address labels privately, organize tracking numbers, and audit fulfillment profit.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Adsterra Native Banner before informational shipping articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdsterraNativeBanner />
      </div>

      {/* LOGISTICS GUIDES & SEO ARTICLES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-1">
              Knowledge Base (30 Guides)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] dark:text-white">
              Shipping &amp; Freight Learning Center
            </h2>
          </div>
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#F59E0B] transition-colors"
          >
            <span>Read all 30 articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.slice(0, 6).map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 shadow-sm hover:shadow-md hover:border-[#0F766E]/45 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                  <span className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readMinutes} min read</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#172B3A] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                  {article.summary}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#DCE6EE]/80 dark:border-[#1E3A52] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                <BookOpen className="w-4 h-4" />
                <span>Read Guide</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOMEPAGE FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FaqAccordion faqs={HOME_FAQS} heading="Frequently Asked Questions" />
      </section>
    </>
  );
};
