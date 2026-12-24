import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator } from 'lucide-react';
import { ARTICLE_BY_SLUG } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOOL_BY_SLUG } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { NotFoundPage } from './NotFoundPage';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? ARTICLE_BY_SLUG[slug] : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => ARTICLE_BY_SLUG[s])
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const canonicalPath = `/guides/${article.slug}`;

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      author: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
        url: `${SITE_CONFIG.domain}/about-founder/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentNetwork,
        url: SITE_CONFIG.parentWebsite,
      },
      mainEntityOfPage: `${SITE_CONFIG.domain}${canonicalPath}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.domain}/guides/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: `${SITE_CONFIG.domain}${canonicalPath}`,
        },
      ],
    },
  ];

  if (article.faqs && article.faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={canonicalPath}
        type="article"
        jsonLd={jsonLd}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 max-w-4xl space-y-8">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Guides', to: '/guides/' },
                { label: article.title },
              ]}
            />

            <article className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-[0_10px_28px_-14px_rgba(91,33,182,0.16)] space-y-7">
              <header className="space-y-3 border-b border-[#E9DDFB] dark:border-[#331D5E] pb-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-purple-200/75">
                  <span className="font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readMinutes} min read</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    By{' '}
                    <Link
                      to="/about-founder/"
                      className="underline decoration-[#DDD6FE] hover:text-[#5B21B6] dark:hover:text-[#FDBA74]"
                    >
                      {SITE_CONFIG.founder}
                    </Link>
                  </span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white tracking-tight leading-tight">
                  {article.title}
                </h1>
                <p className="text-base sm:text-lg text-[#64748B] dark:text-purple-100/80 leading-relaxed">
                  {article.summary}
                </p>
              </header>

              {/* Guide Body Sections (Proper H2 / H3 Hierarchy) */}
              <div className="space-y-8">
                {article.sections.map((section, sectionIdx) => (
                  <React.Fragment key={section.h2}>
                    <section className="space-y-3.5">
                      <h2 className="font-display text-2xl font-extrabold text-[#17113A] dark:text-white">
                        {section.h2}
                      </h2>
                      {section.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className="text-[15.5px] leading-relaxed text-[#17113A] dark:text-purple-100/90"
                        >
                          {p}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-[#17113A] dark:text-purple-100/90">
                          {section.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {section.subSections && (
                        <div className="space-y-4 pt-1">
                          {section.subSections.map((sub) => (
                            <div key={sub.h3} className="space-y-1.5">
                              <h3 className="font-display text-lg font-bold text-[#5B21B6] dark:text-[#C4B5FD]">
                                {sub.h3}
                              </h3>
                              <p className="text-[15px] leading-relaxed text-[#17113A] dark:text-purple-100/90">
                                {sub.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>

                    {sectionIdx === 0 && article.sections.length > 1 && (
                      <AdsterraBanner variant="300x250" className="py-2" />
                    )}
                  </React.Fragment>
                ))}

                {article.exampleNote && (
                  <div className="rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] p-5 text-sm leading-relaxed text-[#17113A] dark:text-purple-100">
                    {article.exampleNote}
                  </div>
                )}
              </div>
            </article>

            <AdsterraNativeBanner />

            {/* Internal Links to Relevant Calculators */}
            {relatedTools.length > 0 && (
              <section className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-sm">
                <h2 className="font-display text-xl font-extrabold text-[#17113A] dark:text-white mb-4">
                  Try Related Shipping Calculators
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {relatedTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] hover:border-[#7C3AED] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-[#EDE9FE] dark:bg-[#2D1859] text-[#5B21B6] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                          <Calculator className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] truncate">
                            {tool.name}
                          </div>
                          <div className="text-xs text-[#64748B] dark:text-purple-200/70 truncate">
                            Free browser calculator
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FF7A18] shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <ResponsiveAdSlot variant="320x50" viewport="mobile" />

            {article.faqs && article.faqs.length > 0 && (
              <FaqAccordion faqs={article.faqs} heading="Guide FAQs" />
            )}

            {/* Related Guides */}
            {relatedArticles.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-extrabold text-[#17113A] dark:text-white mb-4">
                  Continue Reading
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/guides/${rel.slug}`}
                      className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-5 hover:border-[#7C3AED] transition-colors flex flex-col justify-between group"
                    >
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA] mb-1.5">
                          {rel.category}
                        </p>
                        <h3 className="font-display font-bold text-base text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] mb-2 leading-snug">
                          {rel.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-purple-200/70 mt-3">
                        <BookOpen className="w-3.5 h-3.5 text-[#FF7A18]" />
                        <span>{rel.readMinutes} min read</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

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
