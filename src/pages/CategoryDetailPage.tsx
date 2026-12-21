import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MAIN_CATEGORIES,
  MAIN_CATEGORY_BY_SLUG,
  type MainCategorySlug,
} from '../data/categories';
import { getCategoryToolCount, getToolsForMainCategory } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryOrb3D } from '../components/CircularBadge3D';
import { CircularToolCard } from '../components/CircularToolCard';
import { ToolExplorer } from '../components/ToolExplorer';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useBookmarks } from '../hooks/useBookmarks';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export const CategoryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? MAIN_CATEGORY_BY_SLUG[slug as MainCategorySlug] : undefined;
  const { bookmarks, toggleBookmark } = useBookmarks();

  const tools = useMemo(
    () => (category ? getToolsForMainCategory(category.slug) : []),
    [category],
  );

  const otherCategories = useMemo(
    () => MAIN_CATEGORIES.filter((c) => c.slug !== category?.slug),
    [category],
  );

  usePageMeta({
    title: category?.seoTitle ?? 'Category Not Found | RajShippingBox',
    description:
      category?.seoDescription ??
      'Browse all 15 shipping, freight, and logistics tool categories on RajShippingBox.',
    canonicalPath: category ? `/category/${category.slug}` : '/categories',
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.name },
        ]}
      />

      {/* Category Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-white via-[#F6F0FF] to-[#FFF4EB] dark:from-[#1A0E33] dark:via-[#211044] dark:to-[#241335] p-6 sm:p-9 shadow-[0_12px_34px_-16px_rgba(91,33,182,0.22)]">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
          <div className="shrink-0">
            <CategoryOrb3D
              category={category}
              size="xl"
              active
              countLabel={`${tools.length} Tools`}
            />
          </div>
          <div className="space-y-3 flex-1">
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#5B21B6] to-[#FF7A18] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Category {category.id} of 15 · {tools.length} Published {tools.length === 1 ? 'Tool' : 'Tools'}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17113A] dark:text-white">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-purple-100/80 max-w-2xl leading-relaxed">
              {category.description} Every tool runs instantaneously in your browser with
              transparent formulas and zero signup.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DDFB] bg-white px-4 py-2 text-xs font-bold text-[#5B21B6] hover:bg-[#EDE9FE] dark:border-[#331D5E] dark:bg-[#130927] dark:text-purple-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                All 15 Categories
              </Link>
              <Link
                to="/shipping-tools"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF9E3D] to-[#EA580C] px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95"
              >
                Browse All 46 Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Consistent Circular 3D Tools Explorer inside Category */}
      <ToolExplorer
        baseTools={tools}
        lockMainCategory
        initialMainCategory={category.slug}
        bookmarkedSlugs={bookmarks}
        onToggleBookmark={toggleBookmark}
        showSavedToggle
        sectionId={`category-${category.slug}`}
        eyebrow={`${category.name} · Circular Tool View`}
        heading={`Tools in ${category.shortName}`}
        renderCard={(tool, isSaved) => (
          <CircularToolCard
            tool={tool}
            isSaved={isSaved}
            onToggleSave={toggleBookmark}
          />
        )}
      />

      <AdsterraNativeBanner />

      {/* Explore Other Categories (Consistent Circular Style) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#17113A] dark:text-white">
            Switch to Another Category
          </h2>
          <Link
            to="/categories"
            className="text-xs font-bold text-[#5B21B6] hover:text-[#FF7A18] dark:text-[#C4B5FD]"
          >
            View All 15 →
          </Link>
        </div>
        <div className="rsb-no-scrollbar flex gap-4 overflow-x-auto py-2">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group flex w-28 shrink-0 flex-col items-center text-center"
            >
              <CategoryOrb3D category={cat} size="md" />
              <span className="mt-2 font-display text-xs font-extrabold leading-tight text-[#17113A] group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74]">
                {cat.shortName}
              </span>
              <span className="text-[10.5px] font-semibold text-[#64748B] dark:text-purple-200/70">
                {getCategoryToolCount(cat.slug)} tools
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
