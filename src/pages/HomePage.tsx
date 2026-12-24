import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Calculator,
  Container,
  Globe,
  Headphones,
  Layers,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { MAIN_CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import {
  FEATURED_TOOLS,
  PUBLISHED_TOOLS,
  RECENT_TOOLS,
  getCategoryToolCount,
} from '../data/tools';
import { DEFAULT_FILTER_STATE, filterAndSortTools } from '../utils/toolFilter';
import { HeroIllustration } from '../components/HeroIllustration';
import { CircularCategoryCarousel } from '../components/CircularCategoryCarousel';
import { CircularToolCard } from '../components/CircularToolCard';
import { ToolOrb3D } from '../components/CircularBadge3D';
import { NetworkGrid } from '../components/NetworkGrid';
import { ToolExplorer } from '../components/ToolExplorer';
import { FaqAccordion } from '../components/FaqAccordion';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useBookmarks } from '../hooks/useBookmarks';
import { usePageMeta } from '../hooks/usePageMeta';

const SHORTCUT_CARDS = [
  {
    title: 'Shipping Calculators',
    to: '/category/shipping-cost-calculators',
    icon: Calculator,
    gradient: 'linear-gradient(135deg, #6366F1 0%, #9333EA 100%)',
    shadow: 'rgba(124, 58, 237, 0.36)',
  },
  {
    title: 'Freight Calculators',
    to: '/category/freight-calculators',
    icon: Truck,
    gradient: 'linear-gradient(135deg, #FDBA74 0%, #FF7A18 48%, #EA580C 100%)',
    shadow: 'rgba(234, 88, 12, 0.38)',
  },
  {
    title: 'Import & Export Tools',
    to: '/category/import-export-tools',
    icon: ArrowLeftRight,
    gradient: 'linear-gradient(135deg, #A855F7 0%, #5B21B6 100%)',
    shadow: 'rgba(91, 33, 182, 0.38)',
  },
  {
    title: 'Cargo & Container Tools',
    to: '/category/cargo-container-tools',
    icon: Container,
    gradient: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
    shadow: 'rgba(4, 120, 87, 0.34)',
  },
];

const TRUST_STRIP = [
  {
    icon: ShieldCheck,
    color: 'text-[#5B21B6] dark:text-[#A78BFA]',
    bg: 'bg-[#EDE9FE] dark:bg-[#2F185E]',
    line1: `${PUBLISHED_TOOLS.length} Free`,
    line2: 'Shipping Tools',
  },
  {
    icon: Zap,
    color: 'text-[#F59E0B] dark:text-[#FBBF24]',
    bg: 'bg-[#FEF3C7] dark:bg-[#3A2708]',
    line1: 'Accurate &',
    line2: 'Easy to Use',
  },
  {
    icon: Layers,
    color: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    bg: 'bg-[#F3E8FF] dark:bg-[#2C1655]',
    line1: 'For Businesses',
    line2: '& Individuals',
  },
  {
    icon: Users,
    color: 'text-[#EA580C] dark:text-[#FB923C]',
    bg: 'bg-[#FFEDD5] dark:bg-[#3B1D0B]',
    line1: `${ARTICLES.length} Practical`,
    line2: 'Shipping Guides',
  },
  {
    icon: Headphones,
    color: 'text-[#4F46E5] dark:text-[#818CF8]',
    bg: 'bg-[#E0E7FF] dark:bg-[#1E1B4B]',
    line1: '100% Browser',
    line2: 'Private & Fast',
  },
];

const HOME_FAQS = [
  {
    question: 'Are all shipping, freight, and customs calculators on RajShippingBox free?',
    answer:
      'Yes. All 46 tools across 15 categories are 100% free to use directly in your browser with no account signup, no paywalls, and no hidden subscriptions.',
  },
  {
    question: 'Do these tools fetch live courier rates or customs tariff APIs?',
    answer:
      'No. Courier contracts, spot container rates, and HS tariff codes vary by lane and account. Every calculator lets you enter your own quoted rate, divisor, currency, and duty percentage for transparent, accurate cost modeling.',
  },
  {
    question: 'How does the 15-category circular shipping platform help me find tools faster?',
    answer:
      'You can swipe or browse all 15 specialized categories — from Shipping Cost and Air/Sea/Road Freight to Customs, Warehouse, and Business Profit — directly from the homepage carousel, the Categories directory, or inside the global search bar.',
  },
  {
    question: 'Where can I read detailed shipping guides and logistics explanations?',
    answer:
      'Visit our dedicated Guides section at /guides/ for practical educational guides covering volumetric weight, chargeable weight, CBM, containers, customs duties, bills of lading, packing, and e-commerce shipping.',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { bookmarks, toggleBookmark } = useBookmarks();

  const [heroSearch, setHeroSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const blurTimer = useRef<number | null>(null);

  usePageMeta({
    title: 'RajShippingBox – Shipping & Logistics Tools Platform (46 Free Calculators)',
    description:
      'Ship Smarter. Calculate Better. Free international shipping cost, freight, volumetric weight, CBM, container loading, customs duty, warehouse, and logistics calculators across 15 categories with practical guides.',
    canonicalPath: '/',
  });

  const q = heroSearch.trim().toLowerCase();

  const quickMatches = useMemo(() => {
    if (!q) return { tools: [], categories: [], guides: [] };
    return {
      tools: filterAndSortTools(PUBLISHED_TOOLS, {
        ...DEFAULT_FILTER_STATE,
        query: q,
      }).slice(0, 5),
      categories: MAIN_CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q),
      ).slice(0, 3),
      guides: ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q),
      ).slice(0, 2),
    };
  }, [q]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickMatches.tools.length > 0) {
      navigate(`/tools/${quickMatches.tools[0].slug}`);
      return;
    }
    if (quickMatches.categories.length > 0) {
      navigate(`/category/${quickMatches.categories[0].slug}`);
      return;
    }
    if (quickMatches.guides.length > 0) {
      navigate(`/guides/${quickMatches.guides[0].slug}`);
      return;
    }
    document.getElementById('all-shipping-tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredStripTools = useMemo(
    () =>
      FEATURED_TOOLS.length >= 4
        ? FEATURED_TOOLS.slice(0, 8)
        : PUBLISHED_TOOLS.slice(0, 8),
    [],
  );

  return (
    <div className="space-y-5 sm:space-y-8 pb-6 sm:pb-8">
      {/* 1. Wide Responsive Hero Matching Reference Composition */}
      <section className="relative overflow-hidden border-b border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-[#F7F3FF] via-white to-[#FFF3E8] dark:from-[#160B2F] dark:via-[#120826] dark:to-[#221138]">
        {/* Decorative ambient glow blobs */}
        <div
          className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full opacity-45 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C4B5FD 0%, transparent 72%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-96 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FDBA74 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 pb-2 sm:pt-6 sm:pb-4 lg:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-4">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-3 sm:space-y-4 z-10 text-left">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_6px_14px_-4px_rgba(255,122,24,0.5)]"
                style={{ background: 'linear-gradient(90deg, #FF9E3D 0%, #EA580C 100%)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                All-in-One · {PUBLISHED_TOOLS.length} Free Tools
              </span>

              <h1 className="font-display text-[26px] min-[375px]:text-[29px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#2E1065] dark:text-white">
                Shipping &amp; Logistics Tools{' '}
                <span className="bg-gradient-to-r from-[#FF7A18] to-[#EA580C] bg-clip-text text-transparent">
                  Platform
                </span>
              </h1>

              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#475569] dark:text-purple-100/80 max-w-md">
                Calculate shipping costs, sea &amp; air freight, import-export expenses, cargo
                containers, volumetric weight, delivery time, and business profit across{' '}
                <strong className="text-[#5B21B6] dark:text-[#FDBA74]">15 categories</strong> with{' '}
                <strong className="text-[#5B21B6] dark:text-[#FDBA74]">practical guides</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                <a
                  href="#all-shipping-tools"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4.5 min-[375px]:px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-extrabold text-white shadow-[0_10px_22px_-6px_rgba(234,88,12,0.58)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_26px_-6px_rgba(234,88,12,0.68)] whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, #FFA23E 0%, #FF7A18 48%, #EA580C 100%)',
                  }}
                >
                  <span>Explore Shipping Tools</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-white/90 px-4 sm:px-5 py-2.5 sm:py-3 text-[13px] sm:text-sm font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#3D2470] dark:bg-[#1E103B] dark:text-purple-200 dark:hover:bg-[#2B1756] whitespace-nowrap"
                >
                  15 Categories
                </Link>
              </div>
            </div>

            {/* Right Layered 3D Shipping Scene */}
            <div className="lg:col-span-7 w-full">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* 2. Four Gradient Category Shortcut Cards */}
        <section
          aria-label="Quick tool category shortcuts"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4"
        >
          {SHORTCUT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group relative flex items-center gap-2.5 sm:gap-3 overflow-hidden rounded-2xl border border-white/40 px-3 py-3 sm:px-5 sm:py-4 text-white transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.01] min-w-0"
                style={{
                  background: card.gradient,
                  boxShadow: `0 10px 22px -8px ${card.shadow}, inset 0 2px 6px rgba(255,255,255,0.32)`,
                }}
              >
                <span className="flex h-9 w-9 min-[375px]:h-10 min-[375px]:w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white/22 backdrop-blur-xs shadow-inner transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" strokeWidth={2.2} />
                </span>
                <span className="font-display text-[12px] min-[375px]:text-[13px] sm:text-[15px] font-extrabold leading-tight drop-shadow-xs">
                  {card.title}
                </span>
              </Link>
            );
          })}
        </section>

        {/* 3. Prominent Search Bar + Purple Filter Button */}
        <section aria-label="Search shipping tools, calculators or categories" className="relative">
          <form
            onSubmit={handleHeroSearchSubmit}
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#17113A]/70 dark:text-purple-200/80 absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={heroSearch}
                onFocus={() => {
                  if (blurTimer.current) window.clearTimeout(blurTimer.current);
                  setSearchOpen(true);
                }}
                onBlur={() => {
                  blurTimer.current = window.setTimeout(() => setSearchOpen(false), 180);
                }}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search shipping tools, calculators or categories..."
                aria-label="Search shipping tools, calculators or categories"
                className="w-full rounded-full border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] pl-11 sm:pl-13 pr-10 py-3.5 sm:py-4 text-sm sm:text-[15px] font-medium text-[#17113A] dark:text-white placeholder:text-[#64748B] shadow-[0_10px_28px_-12px_rgba(91,33,182,0.2)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
              {heroSearch && (
                <button
                  type="button"
                  onClick={() => setHeroSearch('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#64748B] hover:text-[#17113A] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Autocomplete Dropdown */}
              {searchOpen && q.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 z-30 rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] shadow-2xl overflow-hidden divide-y divide-[#EDE9FE] dark:divide-[#2E1958]">
                  {quickMatches.categories.length > 0 && (
                    <div className="p-2">
                      <p className="px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                        Categories
                      </p>
                      {quickMatches.categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/category/${cat.slug}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348]"
                        >
                          <span className="font-display text-sm font-bold text-[#17113A] dark:text-white">
                            {cat.name}
                          </span>
                          <span className="text-xs font-semibold text-[#5B21B6] dark:text-[#FDBA74]">
                            {getCategoryToolCount(cat.slug)} tools
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {quickMatches.tools.length > 0 && (
                    <div className="p-2">
                      <p className="px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                        Matching Tools
                      </p>
                      {quickMatches.tools.map((tool) => (
                        <Link
                          key={tool.slug}
                          to={`/tools/${tool.slug}`}
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348]"
                        >
                          <ToolOrb3D icon={tool.icon} seedKey={tool.slug} size="xs" />
                          <div className="min-w-0 flex-1">
                            <div className="font-display text-sm font-bold text-[#17113A] dark:text-white truncate">
                              {tool.name}
                            </div>
                            <div className="text-[11px] text-[#64748B] dark:text-purple-200/70 truncate">
                              {tool.description}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#FF7A18] shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {quickMatches.guides.length > 0 && (
                    <div className="p-2">
                      <p className="px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                        Shipping Guides
                      </p>
                      {quickMatches.guides.map((g) => (
                        <Link
                          key={g.slug}
                          to={`/guides/${g.slug}`}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348]"
                        >
                          <BookOpen className="w-4 h-4 text-[#FF7A18] shrink-0" />
                          <span className="font-display text-sm font-bold text-[#17113A] dark:text-white truncate">
                            {g.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {quickMatches.tools.length === 0 &&
                    quickMatches.categories.length === 0 &&
                    quickMatches.guides.length === 0 && (
                      <div className="p-4 text-center text-xs text-[#64748B] dark:text-purple-200/75">
                        No matches found for "{heroSearch.trim()}". Try sea freight, CBM, duty, or air cargo.
                      </div>
                    )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('all-shipping-tools')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              aria-label="Jump to advanced filters"
              title="Open advanced filters"
              className="flex h-12 w-12 sm:h-[54px] sm:w-[58px] shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_8px_18px_-6px_rgba(91,33,182,0.5)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)' }}
            >
              <SlidersHorizontal className="w-5 h-5" strokeWidth={2.3} />
            </button>
          </form>
        </section>

        {/* 4. Circular 3D Auto-Scrolling Carousel Showing ALL 15 Categories */}
        <CircularCategoryCarousel />

        {/* 5. Practical Shipping & Logistics Guides Preview */}
        <section aria-labelledby="home-guides-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #5B21B6 0%, #3B0764 100%)' }}
                aria-hidden="true"
              >
                <BookOpen className="w-4 h-4" />
              </span>
              <div>
                <h2
                  id="home-guides-heading"
                  className="font-display text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#17113A] dark:text-white"
                >
                  Shipping &amp; Logistics Guides
                </h2>
                <p className="hidden sm:block text-xs text-[#64748B] dark:text-purple-200/75">
                  Practical guides covering costs, volumetric weight, CBM, containers, customs, and e-commerce shipping
                </p>
              </div>
            </div>
            <Link
              to="/guides/"
              className="inline-flex items-center gap-1 rounded-full border border-[#E9DDFB] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#231246] dark:text-purple-200 whitespace-nowrap"
            >
              View All {ARTICLES.length}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ARTICLES.slice(0, 4).map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E9DDFB] bg-white p-4 shadow-[0_6px_18px_-10px_rgba(91,33,182,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4B5FD] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:hover:border-[#7C3AED]"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                    {guide.category}
                  </span>
                  <h3 className="font-display text-sm font-extrabold leading-snug text-[#17113A] group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74] line-clamp-2">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-purple-200/75 line-clamp-2">
                    {guide.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C] dark:text-[#FDBA74]">
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Two Rich Gradient Promo Banners */}
        <section
          aria-label="Featured calculators highlight"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          {/* Purple Promo Banner */}
          <div
            className="relative overflow-hidden rounded-3xl p-6 sm:p-7 text-white shadow-[0_14px_30px_-12px_rgba(91,33,182,0.45)]"
            style={{
              background: 'linear-gradient(125deg, #6D28D9 0%, #4C1D95 55%, #3B0764 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-white/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="space-y-2.5 max-w-[260px]">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  Calculate Shipping &amp; Freight Cost
                </h3>
                <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
                  Estimate parcel, cargo, container, sea, air &amp; road delivery costs with ease.
                </p>
                <div className="pt-1.5">
                  <Link
                    to="/tools/shipping-cost-calculator"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#3B0764] shadow-md transition-transform hover:scale-105"
                  >
                    Start Calculating
                    <ArrowRight className="w-4 h-4 text-[#FF7A18]" />
                  </Link>
                </div>
              </div>

              {/* Miniature 3D Ship Graphic */}
              <svg viewBox="0 0 140 110" className="hidden sm:block h-28 w-36 shrink-0 drop-shadow-lg" aria-hidden="true">
                <rect x="24" y="34" width="26" height="18" rx="2" fill="#FF7A18" />
                <rect x="52" y="34" width="26" height="18" rx="2" fill="#FDE047" />
                <rect x="80" y="34" width="26" height="18" rx="2" fill="#38BDF8" />
                <rect x="38" y="18" width="26" height="16" rx="2" fill="#A78BFA" />
                <rect x="66" y="18" width="26" height="16" rx="2" fill="#FB923C" />
                <path d="M10 56L130 52L116 86H28L10 56Z" fill="#1E1B4B" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
                <path d="M22 76H120L116 86H28L22 76Z" fill="#FF7A18" />
                <path d="M4 90C30 82 60 96 92 88C112 83 128 90 136 88V102H4V90Z" fill="#38BDF8" fillOpacity="0.45" />
              </svg>
            </div>
          </div>

          {/* Orange Promo Banner */}
          <div
            className="relative overflow-hidden rounded-3xl p-6 sm:p-7 text-white shadow-[0_14px_30px_-12px_rgba(234,88,12,0.45)]"
            style={{
              background: 'linear-gradient(125deg, #FDBA74 0%, #FF7A18 45%, #EA580C 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-yellow-200/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="space-y-2.5 max-w-[260px]">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  Plan Your Import &amp; Export
                </h3>
                <p className="text-xs sm:text-sm text-orange-50/95 leading-relaxed">
                  Tools for global trade, EXW/FOB/CIF costs, customs duty, volume &amp; more.
                </p>
                <div className="pt-1.5">
                  <Link
                    to="/category/import-export-tools"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#9A3412] shadow-md transition-transform hover:scale-105"
                  >
                    Explore Trade Tools
                    <ArrowRight className="w-4 h-4 text-[#5B21B6]" />
                  </Link>
                </div>
              </div>

              {/* Miniature Globe + Plane Graphic */}
              <svg viewBox="0 0 140 110" className="hidden sm:block h-28 w-36 shrink-0 drop-shadow-lg" aria-hidden="true">
                <circle cx="80" cy="60" r="36" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
                <ellipse cx="80" cy="60" rx="16" ry="36" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
                <path d="M44 60H116" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
                <path d="M18 44L84 18L70 36L82 48L58 40L38 54L44 42L18 44Z" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.6" strokeLinejoin="round" />
                <rect x="20" y="64" width="32" height="28" rx="3" fill="#FDE047" stroke="#9A3412" strokeWidth="1.3" />
                <rect x="34" y="64" width="6" height="28" fill="#5B21B6" fillOpacity="0.7" />
              </svg>
            </div>
          </div>
        </section>

        {/* 7. Five-Column Trust Strip */}
        <section
          aria-label="Why choose RajShippingBox"
          className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] px-4 py-5 shadow-[0_8px_24px_-14px_rgba(91,33,182,0.16)]"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EDE9FE] dark:divide-[#2E1958]">
            {TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.line2}
                  className="flex items-center gap-3 pt-3 sm:pt-0 lg:pl-4 first:pt-0 first:lg:pl-0"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.bg} ${item.color}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.3} />
                  </span>
                  <div className="text-xs sm:text-[13px] font-extrabold leading-tight text-[#17113A] dark:text-white">
                    <div>{item.line1}</div>
                    <div className="text-[#64748B] dark:text-purple-200/80 font-semibold">
                      {item.line2}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Featured Shipping Tools (Horizontal Reference Cards) */}
        <section aria-labelledby="featured-tools-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #FBBF24 0%, #EA580C 100%)' }}
                aria-hidden="true"
              >
                <Star className="w-4.5 h-4.5 fill-current" />
              </span>
              <h2
                id="featured-tools-heading"
                className="font-display text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#17113A] dark:text-white"
              >
                Featured Shipping Tools
              </h2>
            </div>
            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-1 rounded-full border border-[#E9DDFB] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#231246] dark:text-purple-200"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {featuredStripTools.map((tool) => (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E9DDFB] bg-white px-4 py-3.5 shadow-[0_6px_18px_-10px_rgba(91,33,182,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4B5FD] hover:shadow-[0_12px_24px_-10px_rgba(91,33,182,0.24)] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:hover:border-[#7C3AED]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ToolOrb3D icon={tool.icon} seedKey={tool.slug} size="sm" />
                  <span className="font-display text-sm font-extrabold leading-snug text-[#17113A] group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74] line-clamp-2">
                    {tool.name}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FDE047] via-[#FF9E3D] to-[#EA580C] text-[#3B0764] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 9. Recently Added Calculators (Circular 3D Visual Style) */}
        <section aria-labelledby="recent-tools-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)' }}
                aria-hidden="true"
              >
                <Globe className="w-4.5 h-4.5" />
              </span>
              <div>
                <h2
                  id="recent-tools-heading"
                  className="font-display text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#17113A] dark:text-white"
                >
                  Popular &amp; Recently Added Calculators
                </h2>
                <p className="hidden sm:block text-xs text-[#64748B] dark:text-purple-200/75">
                  New ocean, air, road, warehouse, and business shipping tools added across all 15 categories
                </p>
              </div>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 rounded-full border border-[#E9DDFB] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-bold text-[#4C1D95] transition-colors hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#231246] dark:text-purple-200"
            >
              15 Categories
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {RECENT_TOOLS.slice(0, 8).map((tool) => (
              <CircularToolCard
                key={tool.slug}
                tool={tool}
                isSaved={bookmarks.includes(tool.slug)}
                onToggleSave={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* Adsterra Native Banner */}
        <AdsterraNativeBanner />

        {/* 10. Full Global Tool Explorer (All 46 Tools + 15-Category Filters) */}
        <ToolExplorer
          baseTools={PUBLISHED_TOOLS}
          externalQuery={heroSearch}
          bookmarkedSlugs={bookmarks}
          onToggleBookmark={toggleBookmark}
          showSavedToggle
          sectionId="all-shipping-tools"
          eyebrow={`Complete Directory · ${PUBLISHED_TOOLS.length} Published Tools`}
          heading="Explore All Shipping & Logistics Tools"
        />

        {/* 11. Explore the RajToolBox Network (All 26 Websites) */}
        <NetworkGrid compact />

        {/* 12. FAQs */}
        <FaqAccordion
          faqs={HOME_FAQS}
          heading="Frequently Asked Questions"
        />
      </div>
    </div>
  );
};
