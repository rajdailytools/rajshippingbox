import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Search, X } from 'lucide-react';
import { ARTICLE_CATEGORIES, ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';

interface ArticlesListPageProps {
  mode?: 'guides' | 'articles';
}

export const ArticlesListPage: React.FC<ArticlesListPageProps> = ({ mode = 'guides' }) => {
  const [selectedCat, setSelectedCat] = useState<string>('All Articles');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      const catOk = selectedCat === 'All Articles' || art.category === selectedCat;
      const qOk =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCat, query]);

  const heading =
    mode === 'guides'
      ? 'Shipping & Logistics Guides'
      : 'Shipping & Logistics Articles';
  const canonicalPath = '/guides/';

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Shipping & Logistics Guides – RajShippingBox',
      url: `${SITE_CONFIG.domain}${canonicalPath}`,
      description:
        'Practical educational guides covering shipping costs, volumetric weight, chargeable weight, CBM, containers, customs duties, bills of lading, packing, and e-commerce fulfillment.',
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentNetwork,
        url: SITE_CONFIG.parentWebsite,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.domain}${canonicalPath}` },
      ],
    },
  ];

  const renderGuideCard = (article: (typeof ARTICLES)[number]) => (
    <article
      key={article.slug}
      className="group bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 shadow-[0_8px_24px_-12px_rgba(91,33,182,0.14)] hover:shadow-[0_14px_30px_-12px_rgba(91,33,182,0.24)] hover:border-[#C4B5FD] dark:hover:border-[#7C3AED] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-purple-200/75 mb-2.5">
          <span className="text-[#5B21B6] dark:text-[#A78BFA] font-extrabold uppercase tracking-wider text-[11px]">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.readMinutes} min read</span>
        </div>
        <Link to={`/guides/${article.slug}`}>
          <h2 className="font-display text-lg font-extrabold text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] mb-2 leading-snug transition-colors">
            {article.title}
          </h2>
        </Link>
        <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed line-clamp-3">
          {article.summary}
        </p>
      </div>

      <div className="pt-4 mt-5 border-t border-[#EDE9FE] dark:border-[#2E1958] flex items-center justify-between gap-2">
        <Link
          to={`/guides/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B21B6] dark:text-[#C4B5FD] hover:text-[#FF7A18] dark:hover:text-[#FDBA74] transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Read Guide</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <span className="text-xs font-mono font-semibold text-[#64748B] dark:text-purple-200/65">
          #{String(article.id).padStart(2, '0')}
        </span>
      </div>
    </article>
  );

  return (
    <>
      <SeoHead
        title={`${heading} – ${ARTICLES.length} Practical Logistics Guides | RajShippingBox`}
        description={`Read ${ARTICLES.length} practical shipping, freight, volumetric weight, CBM, container capacity, customs duty, documentation, and e-commerce logistics guides paired with interactive calculators.`}
        path={canonicalPath}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guides' }]} />

        <section className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-white via-[#F6F0FF] to-[#FFF4EB] dark:from-[#1A0E33] dark:via-[#211044] dark:to-[#241335] p-6 sm:p-9 shadow-[0_12px_32px_-16px_rgba(91,33,182,0.2)] space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#5B21B6] to-[#FF7A18] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                {ARTICLES.length} Educational Guides
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17113A] dark:text-white">
                {heading}
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-purple-100/80 leading-relaxed">
                Clear, practical explanations of shipping costs, volumetric and chargeable weight,
                CBM measurements, 20ft vs 40ft containers, customs duties, bills of lading,
                packing practices, delays, and e-commerce fulfillment — linked directly to our
                interactive calculators.
              </p>
            </div>

            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(234,88,12,0.5)] hover:scale-[1.02] transition-transform whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, #FFA23E 0%, #FF7A18 48%, #EA580C 100%)' }}
            >
              <Calculator className="w-4 h-4" />
              <span>Open Shipping Calculators</span>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-[#E9DDFB]/80 dark:border-[#331D5E]">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-[#5B21B6] dark:text-[#A78BFA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${ARTICLES.length} shipping & logistics guides...`}
                aria-label="Search shipping guides"
                className="w-full rounded-full border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#120826] pl-10 pr-10 py-2.5 text-sm text-[#17113A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear guide search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#64748B] hover:text-[#17113A] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {ARTICLE_CATEGORIES.map((cat) => {
                const label = cat === 'All Articles' ? 'All Guides' : cat;
                const active = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#5B21B6] text-white shadow-sm'
                        : 'bg-white dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] text-[#64748B] dark:text-purple-200/80 hover:border-[#7C3AED] hover:text-[#5B21B6] dark:hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-12 text-center space-y-3">
            <p className="font-display text-lg font-extrabold text-[#17113A] dark:text-white">
              No guides matched "{query}"
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCat('All Articles');
              }}
              className="rounded-full bg-[#5B21B6] px-5 py-2.5 text-sm font-bold text-white cursor-pointer hover:bg-[#3B0764]"
            >
              Show All {ARTICLES.length} Guides
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.slice(0, 6).map(renderGuideCard)}
            </div>

            {filtered.length > 6 && (
              <>
                <AdsterraBanner variant="300x250" className="py-1" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.slice(6).map(renderGuideCard)}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};
