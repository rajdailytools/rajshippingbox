import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularToolCard } from '../components/CircularToolCard';
import { useBookmarks } from '../hooks/useBookmarks';
import { usePageMeta } from '../hooks/usePageMeta';

export const SavedToolsPage: React.FC = () => {
  const { bookmarks, toggleBookmark, clearBookmarks } = useBookmarks();

  usePageMeta({
    title: 'Saved Shipping & Logistics Tools | RajShippingBox',
    description:
      'Quick access to your bookmarked shipping, freight, customs, and logistics calculators saved locally in your browser.',
    canonicalPath: '/saved',
    noIndex: true,
  });

  const savedTools = useMemo(
    () => PUBLISHED_TOOLS.filter((t) => bookmarks.includes(t.slug)),
    [bookmarks],
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Saved Tools' },
        ]}
      />

      <section className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-white via-[#F6F0FF] to-[#FFF4EB] dark:from-[#1A0E33] dark:via-[#211044] dark:to-[#241335] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
            <Bookmark className="w-4 h-4 fill-[#FF7A18] text-[#FF7A18]" />
            Stored Locally in Your Browser
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
            Saved Shipping Tools
          </h1>
          <p className="text-sm text-[#64748B] dark:text-purple-100/80">
            {savedTools.length}{' '}
            {savedTools.length === 1 ? 'tool bookmarked' : 'tools bookmarked'} for one-tap access.
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearBookmarks}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All Saved
          </button>
        )}
      </section>

      {savedTools.length === 0 ? (
        <div className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-12 text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#2F185E] dark:text-[#FDBA74]">
            <Bookmark className="h-7 w-7" />
          </div>
          <h2 className="font-display text-xl font-extrabold text-[#17113A] dark:text-white">
            No Saved Tools Yet
          </h2>
          <p className="mx-auto max-w-md text-sm text-[#64748B] dark:text-purple-200/75">
            Click the bookmark icon on any shipping, freight, or customs calculator to pin it here
            for instant access — no account needed.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95"
            >
              Browse 15 Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF9E3D] to-[#EA580C] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95"
            >
              View All 46 Tools
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {savedTools.map((tool) => (
            <CircularToolCard
              key={tool.slug}
              tool={tool}
              isSaved
              onToggleSave={toggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
};
