import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, Bookmark, CheckCircle2, Info, ListChecks } from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PUBLISHED_TOOLS, TOOL_BY_SLUG } from '../data/tools';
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
    relatedTools.length >= 3
      ? relatedTools
      : PUBLISHED_TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 4);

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
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                {
                  label: categoryMeta?.label || 'Shipping Tools',
                  to: categoryMeta?.route || '/shipping-tools',
                },
                { label: tool.name },
              ]}
            />

            {/* Tool Header */}
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-wider uppercase text-[#7C3AED] dark:text-[#C4B5FD] mb-2">
                  {tool.categoryTag} · {tool.toolType} · 100% Free In-Browser
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white tracking-tight mb-3">
                  {tool.name}
                </h1>
                <p className="text-base text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  {tool.intro}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-3">
                  Modes: {tool.transportModes.join(', ')} · Units: {tool.supportedUnits.join(', ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(tool.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors shrink-0 cursor-pointer self-start ${
                  saved
                    ? 'border-[#F97316] bg-[#F97316]/12 text-[#C2410C] dark:text-[#FBBF24]'
                    : 'border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] text-[#17113A] dark:text-slate-200 hover:border-[#7C3AED]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Bookmarked' : 'Bookmark Tool'}</span>
              </button>
            </header>

            {/* Interactive Calculator Workspace Card — completely free of overlapping ads */}
            <section
              aria-label={`${tool.name} interactive calculator`}
              className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm"
            >
              <ToolCalculatorRenderer slug={tool.slug} />
            </section>

            {/* Mobile-only 320x50 strictly below calculator */}
            <ResponsiveAdSlot variant="320x50" viewport="mobile" />

            {/* How to Use This Tool */}
            {tool.howToUse.length > 0 && (
              <section className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#17113A] dark:text-white flex items-center gap-2.5">
                  <ListChecks className="w-6 h-6 text-[#7C3AED] dark:text-[#C4B5FD]" />
                  <span>How to Use This Tool</span>
                </h2>
                <ol className="space-y-2.5 text-[15px] leading-relaxed text-[#64748B] dark:text-[#CBD5E1] list-decimal list-inside">
                  {tool.howToUse.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </section>
            )}

            {/* Explanation & Formula Section */}
            <section className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#17113A] dark:text-white">
                How the {tool.name} Works
              </h2>
              <div className="space-y-3 text-[15px] leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {tool.explanation.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E] p-5 space-y-2">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#5B21B6] dark:text-[#C4B5FD]">
                  Formula / Calculation Method
                </h3>
                <p className="font-mono text-sm sm:text-base font-semibold text-[#17113A] dark:text-white break-words">
                  {tool.formula}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  {tool.formulaNote}
                </p>
              </div>
            </section>

            {/* Worked Example Section */}
            <section className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#17113A] dark:text-white">
                Example Calculation
              </h2>
              <p className="text-[15px] text-[#17113A] dark:text-slate-200 font-medium">
                {tool.example.scenario}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E] p-4">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                    Entered Inputs
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#17113A] dark:text-slate-200">
                    {tool.example.inputs.map((item) => (
                      <li key={item} className="tabular-nums">• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#FAF8FF] dark:bg-[#100722] border border-[#E9DDFB] dark:border-[#331D5E] p-4">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                    Step-by-Step Breakdown
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#17113A] dark:text-slate-200">
                    {tool.example.steps.map((step) => (
                      <li key={step} className="tabular-nums">• {step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-[#16A34A]/10 dark:bg-[#16A34A]/20 border border-[#16A34A]/30 px-4 py-3 text-sm font-semibold text-[#17113A] dark:text-white">
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                <span>{tool.example.result}</span>
              </div>
            </section>

            {/* 300x250 Adsterra Banner away from calculator inputs */}
            <AdsterraBanner variant="300x250" className="py-1" />

            {/* Assumptions & Limitations */}
            {tool.limitations.length > 0 && (
              <section className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm space-y-3">
                <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#F97316]" />
                  <span>Assumptions &amp; Limitations</span>
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {tool.limitations.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            <FaqAccordion faqs={tool.faqs} heading={`${tool.name} – FAQs`} />

            {/* Disclaimer & Info Site Note */}
            <div className="flex items-start gap-3 rounded-2xl bg-white dark:bg-[#1A0E33] border border-[#E9DDFB] dark:border-[#331D5E] p-5 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
              <Info className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
              <p>
                Calculations on {SITE_CONFIG.name} are provided strictly for planning and estimation
                using your entered figures. Final carrier pricing, customs duties, taxes, and transit
                schedules depend on your carrier and destination rules.{' '}
                <Link to="/disclaimer" className="underline text-[#5B21B6] dark:text-[#C4B5FD]">
                  Read disclaimer
                </Link>
                . Looking for practical shipping and logistics guides? Explore our{' '}
                <Link to="/guides/" className="underline text-[#5B21B6] dark:text-[#C4B5FD]">
                  Shipping &amp; Logistics Guides
                </Link>
                .
              </p>
            </div>

            {/* Related Shipping Tools */}
            <section className="pt-2">
              <h2 className="font-display text-2xl font-bold text-[#17113A] dark:text-white mb-5">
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
