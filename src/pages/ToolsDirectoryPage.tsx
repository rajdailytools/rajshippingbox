import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TOOL_CATEGORIES, type ToolCategoryId } from '../data/siteConfig';
import { TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { useBookmarks } from '../hooks/useBookmarks';

interface ToolsDirectoryPageProps {
  defaultCategory?: 'all' | ToolCategoryId;
  pageTitle: string;
  pageSubtitle: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
}

export const ToolsDirectoryPage: React.FC<ToolsDirectoryPageProps> = ({
  defaultCategory = 'all',
  pageTitle,
  pageSubtitle,
  seoTitle,
  seoDescription,
  canonicalPath,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') as ToolCategoryId | null;
  const [selectedCat, setSelectedCat] = useState<'all' | ToolCategoryId>(
    paramCat || defaultCategory,
  );
  const [query, setQuery] = useState('');
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    setSelectedCat(paramCat || defaultCategory);
  }, [paramCat, defaultCategory]);

  const handleCatClick = (cat: 'all' | ToolCategoryId) => {
    setSelectedCat(cat);
    if (cat === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else if (canonicalPath === '/shipping-tools') {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const catOk = selectedCat === 'all' || tool.category === selectedCat;
      const queryOk =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryTag.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [selectedCat, query]);

  return (
    <>
      <SeoHead title={seoTitle} description={seoDescription} path={canonicalPath} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: pageTitle }]} />

        <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 sm:p-8 mb-8 shadow-sm">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-2">
            RajShippingBox Utilities
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white mb-3">
            {pageTitle}
          </h1>
          <p className="text-base text-[#64748B] dark:text-[#94A3B8] max-w-3xl mb-6">
            {pageSubtitle}
          </p>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter shipping tools by name or keyword..."
                className="w-full rounded-xl border border-[#DCE6EE] dark:border-[#1E3A52] bg-[#F4F8FB] dark:bg-[#081522] pl-10 pr-4 py-2.5 text-sm text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCatClick('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCat === 'all'
                    ? 'bg-[#102A43] text-white dark:bg-[#0F766E]'
                    : 'bg-[#F4F8FB] dark:bg-[#081522] text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                }`}
              >
                All (18)
              </button>
              {TOOL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCatClick(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCat === cat.id
                      ? 'bg-[#102A43] text-white dark:bg-[#0F766E]'
                      : 'bg-[#F4F8FB] dark:bg-[#081522] text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </div>
    </>
  );
};
