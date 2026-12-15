import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, CheckCircle2, Info } from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { TOOL_BY_SLUG, TOOLS } from '../data/tools';
import { ToolCalculatorRenderer } from '../components/calculators/ToolCalculatorRenderer';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './NotFoundPage';

export const ToolDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? TOOL_BY_SLUG[slug] : undefined;
  const { toggleBookmark, isBookmarked } = useBookmarks();

  if (!tool) {
    return <NotFoundPage />;
  }

  const categoryMeta = TOOL_CATEGORIES.find((c) => c.id === tool.category);
  const relatedTools = tool.relatedSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const fallbackRelated =
    relatedTools.length >= 3 ? relatedTools : TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 4);

  const canonicalPath = `/tools/${tool.slug}`;

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      url: `${SITE_CONFIG.domain}${canonicalPath}`,
      description: tool.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentNetwork,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: categoryMeta?.label || 'Shipping Tools',
          item: `${SITE_CONFIG.domain}${categoryMeta?.route || '/shipping-tools'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.name,
          item: `${SITE_CONFIG.domain}${canonicalPath}`,
        },
      ],
    },
  ];

  if (tool.faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  const saved = isBookmarked(tool.slug);

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={canonicalPath}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 max-w-5xl space-y-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: categoryMeta?.label || 'Shipping Tools', to: categoryMeta?.route || '/shipping-tools' },
            { label: tool.name },
          ]}
        />

        {/* Tool Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF] mb-2">
              {tool.categoryTag} · 100% Free In-Browser Tool
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white tracking-tight mb-3">
              {tool.name}
            </h1>
            <p className="text-base text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              {tool.intro}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors shrink-0 cursor-pointer self-start ${
              saved
                ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FCD34D]'
                : 'border-[#DCE6EE] dark:border-[#1E3A52] bg-white dark:bg-[#0F2133] text-[#172B3A] dark:text-slate-200 hover:border-[#0F766E]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Bookmarked' : 'Bookmark Tool'}</span>
          </button>
        </header>

        {/* Interactive Calculator Workspace Card */}
        <section
          aria-label={`${tool.name} interactive calculator`}
          className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm"
        >
          <ToolCalculatorRenderer slug={tool.slug} />
        </section>

        {/* Mobile-only 320x50 placed strictly below interactive calculator */}
        <ResponsiveAdSlot variant="320x50" viewport="mobile" />

        {/* Explanation & Formula Section */}
        <section className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#102A43] dark:text-white">
            How the {tool.name} Works
          </h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
            {tool.explanation.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="rounded-xl bg-[#F4F8FB] dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52] p-5 space-y-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
              Formula / Calculation Method
            </h3>
            <p className="font-mono text-sm sm:text-base font-semibold text-[#102A43] dark:text-white break-words">
              {tool.formula}
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              {tool.formulaNote}
            </p>
          </div>
        </section>

        {/* Worked Example Section */}
        <section className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#102A43] dark:text-white">
            Example Calculation
          </h2>
          <p className="text-[15px] text-[#172B3A] dark:text-slate-200 font-medium">
            {tool.example.scenario}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            <div className="rounded-xl bg-[#F4F8FB] dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52] p-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                Entered Inputs
              </h3>
              <ul className="space-y-1.5 text-sm text-[#172B3A] dark:text-slate-200">
                {tool.example.inputs.map((item) => (
                  <li key={item} className="tabular-nums">• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F4F8FB] dark:bg-[#081522] border border-[#DCE6EE] dark:border-[#1E3A52] p-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                Step-by-Step Breakdown
              </h3>
              <ul className="space-y-1.5 text-sm text-[#172B3A] dark:text-slate-200">
                {tool.example.steps.map((step) => (
                  <li key={step} className="tabular-nums">• {step}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/25 px-4 py-3 text-sm font-semibold text-[#102A43] dark:text-white">
            <CheckCircle2 className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
            <span>{tool.example.result}</span>
          </div>
        </section>

        {/* 300x250 Adsterra Banner between Worked Example and FAQs (away from calculator inputs) */}
        <AdsterraBanner variant="300x250" className="py-1" />

        {/* FAQs */}
        <FaqAccordion faqs={tool.faqs} heading={`${tool.name} – FAQs`} />

        {/* Estimate Disclaimer Banner */}
        <div className="flex items-start gap-3 rounded-2xl bg-white dark:bg-[#0F2133] border border-[#DCE6EE] dark:border-[#1E3A52] p-5 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
          <Info className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <p>
            Calculations on {SITE_CONFIG.name} are provided for informational planning and estimation
            purposes only. Actual carrier pricing, customs duties, taxes, route mileage, and transit
            timelines depend on your carrier contract, shipment classification, and destination
            regulations.{' '}
            <Link to="/disclaimer" className="underline text-[#0F766E] dark:text-[#2DD4BF]">
              Read full disclaimer
            </Link>
            .
          </p>
        </div>

        {/* Related Shipping Tools */}
        <section className="pt-2">
          <h2 className="font-display text-2xl font-bold text-[#102A43] dark:text-white mb-5">
            Related Shipping Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fallbackRelated.map((rel) => (
              <ToolCard
                key={rel.slug}
                tool={rel}
                bookmarked={isBookmarked(rel.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>
          </div>

          {/* Dedicated Desktop Sidebar (160x300) — mounts strictly on >=1280px */}
          <div className="hidden xl:block w-[160px] shrink-0">
            <div className="sticky top-24">
              <ResponsiveAdSlot variant="160x300" viewport="desktop-xl" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
