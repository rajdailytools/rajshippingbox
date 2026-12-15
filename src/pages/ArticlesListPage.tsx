import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { ARTICLE_CATEGORIES, ARTICLES } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';

interface ArticlesListPageProps {
  mode?: 'articles' | 'guides';
}

export const ArticlesListPage: React.FC<ArticlesListPageProps> = ({ mode = 'articles' }) => {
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

  const isGuides = mode === 'guides';
  const heading = isGuides ? 'Logistics Guides & Freight Playbooks' : 'Shipping & Logistics Articles';
  const path = isGuides ? '/logistics-guides' : '/articles';

  return (
    <>
      <SeoHead
        title={`${heading} – 30 Practical Shipping Guides | RajShippingBox`}
        description="Read 30 original shipping, freight, volumetric weight, container capacity, customs duty, and e-commerce logistics articles written for importers and online sellers."
        path={path}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: isGuides ? 'Logistics Guides' : 'Articles' }]} />

        <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 sm:p-8 mb-8 shadow-sm">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-2">
            30 Practical Guides
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white mb-3">
            {heading}
          </h1>
          <p className="text-base text-[#64748B] dark:text-[#94A3B8] max-w-3xl mb-6">
            Clear, practical explanations of shipping costs, volumetric weight, CBM measurements,
            20ft vs 40ft containers, customs duties, bills of lading, packing practices, and
            e-commerce fulfillment.
          </p>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 30 shipping & logistics articles..."
                className="w-full rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-[#F4F8FB] dark:bg-[#081522] pl-10 pr-4 py-2.5 text-sm text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {ARTICLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCat === cat
                      ? 'bg-[#102A43] text-white dark:bg-[#0F766E]'
                      : 'bg-[#F4F8FB] dark:bg-[#081522] text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-10 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            No articles matched "{query}".
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.slice(0, 6).map((article) => (
                <article
                  key={article.slug}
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
                    <Link to={`/articles/${article.slug}`}>
                      <h2 className="font-display text-lg font-bold text-[#172B3A] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-2 leading-snug">
                        {article.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#DCE6EE]/80 dark:border-[#1E3A52] flex items-center justify-between">
                    <Link
                      to={`/articles/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#F59E0B] transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                      #{String(article.id).padStart(2, '0')}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length > 6 && (
              <>
                <AdsterraBanner variant="300x250" className="py-1" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.slice(6).map((article) => (
                    <article
                      key={article.slug}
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
                        <Link to={`/articles/${article.slug}`}>
                          <h2 className="font-display text-lg font-bold text-[#172B3A] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] mb-2 leading-snug">
                            {article.title}
                          </h2>
                        </Link>
                        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                          {article.summary}
                        </p>
                      </div>

                      <div className="pt-4 mt-5 border-t border-[#DCE6EE]/80 dark:border-[#1E3A52] flex items-center justify-between">
                        <Link
                          to={`/articles/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#F59E0B] transition-colors"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <span className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                          #{String(article.id).padStart(2, '0')}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};
