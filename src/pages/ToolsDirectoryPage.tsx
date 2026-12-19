import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TOOL_CATEGORIES, type ToolCategoryId } from '../data/siteConfig';
import { PUBLISHED_TOOLS } from '../data/tools';
import { ToolExplorer } from '../components/ToolExplorer';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCountryPreference } from '../hooks/useCountryPreference';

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
  const activeCategory: 'all' | ToolCategoryId = paramCat || defaultCategory;

  const { bookmarks, toggleBookmark } = useBookmarks();
  const { preferredCountry, setPreferredCountry, remember } = useCountryPreference();

  const baseTools = useMemo(() => {
    if (activeCategory === 'all') return PUBLISHED_TOOLS;
    return PUBLISHED_TOOLS.filter((tool) => tool.category === activeCategory);
  }, [activeCategory]);

  const handleCatClick = (cat: 'all' | ToolCategoryId) => {
    if (cat === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  return (
    <>
      <SeoHead title={seoTitle} description={seoDescription} path={canonicalPath} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 space-y-6">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: pageTitle }]} />

            <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-2">
                  RajShippingBox · {baseTools.length} Tools
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white mb-3">
                  {pageTitle}
                </h1>
                <p className="text-base text-[#64748B] dark:text-[#94A3B8] max-w-3xl">
                  {pageSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCatClick('all')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#075985] text-white'
                      : 'bg-[#F1F7FC] dark:bg-[#0B1726] text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                  }`}
                >
                  All ({PUBLISHED_TOOLS.length})
                </button>
                {TOOL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCatClick(cat.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#075985] text-white'
                        : 'bg-[#F1F7FC] dark:bg-[#0B1726] text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveAdSlot variant="320x50" viewport="mobile" />

            <ToolExplorer
              baseTools={baseTools}
              initialCountry={remember ? preferredCountry : 'all'}
              onCountryChange={(c) => {
                if (remember) setPreferredCountry(c);
              }}
              bookmarkedSlugs={bookmarks}
              onToggleBookmark={toggleBookmark}
              showSavedToggle
              sectionId="directory-tools"
            />

            <AdsterraBanner variant="300x250" className="pt-2" />
          </div>

          {/* Dedicated Desktop Sidebar (160x600) — mounts strictly on >=1280px */}
          <div className="hidden xl:block w-[160px] shrink-0">
            <div className="sticky top-24">
              <ResponsiveAdSlot variant="160x600" viewport="desktop-xl" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
