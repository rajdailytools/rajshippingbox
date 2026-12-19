import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_SLUG, type CountrySlug } from '../data/countries';
import { SITE_CONFIG } from '../data/siteConfig';
import { PUBLISHED_TOOLS } from '../data/tools';
import { ToolExplorer } from '../components/ToolExplorer';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { ResponsiveAdSlot } from '../components/ads/ResponsiveAdSlot';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { NotFoundPage } from './NotFoundPage';

export const CountryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const normalized = slug?.toLowerCase() as CountrySlug | undefined;
  const country = normalized && normalized in COUNTRY_BY_SLUG ? COUNTRY_BY_SLUG[normalized] : undefined;

  const { bookmarks, toggleBookmark } = useBookmarks();
  const { preferredCountry, setPreferredCountry, remember, setRemember } =
    useCountryPreference();

  const countryTools = useMemo(() => {
    if (!country) return [];
    return PUBLISHED_TOOLS.filter((tool) => tool.countries.includes(country.slug));
  }, [country]);

  if (!country) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/country/${country.slug}/`;
  const otherCountries = COUNTRIES.filter((c) => c.slug !== country.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Countries',
          item: `${SITE_CONFIG.domain}/#explore-countries`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${country.name} Shipping Tools`,
          item: `${SITE_CONFIG.domain}${canonicalPath}`,
        },
      ],
    },
  ];

  const isSavedPreferred = remember && preferredCountry === country.slug;

  return (
    <>
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={canonicalPath}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 space-y-7">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Countries', to: '/#explore-countries' },
                { label: country.name },
              ]}
            />

            {/* Country Overview Header */}
            <header className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 max-w-3xl">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8]">
                    Country Shipping Toolkit · {countryTools.length} Available Tools
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white flex items-center gap-3">
                    <span aria-hidden="true">{country.flag}</span>
                    <span>{country.name} Shipping Tools</span>
                  </h1>
                  <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                    {country.logisticsNote}
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] text-xs sm:text-sm font-medium text-[#102A43] dark:text-slate-200 cursor-pointer shrink-0 self-start">
                  <input
                    type="checkbox"
                    checked={isSavedPreferred}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setPreferredCountry(country.slug);
                        setRemember(true);
                      } else {
                        setRemember(false);
                        setPreferredCountry('all');
                      }
                    }}
                    className="w-4 h-4 rounded accent-[#075985] cursor-pointer"
                  />
                  <span>Remember {country.shortName}</span>
                </label>
              </div>

              {/* Clean unboxed localization summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#DCE7F1] dark:border-[#1E3A52]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Default Currency
                  </p>
                  <p className="font-display font-bold text-base text-[#102A43] dark:text-white mt-0.5">
                    {country.currency} ({country.currencySymbol.trim()})
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Weight Unit
                  </p>
                  <p className="font-display font-bold text-base text-[#102A43] dark:text-white mt-0.5">
                    {country.weightUnitLabel}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Dimensions &amp; Distance
                  </p>
                  <p className="font-display font-bold text-base text-[#102A43] dark:text-white mt-0.5">
                    {country.defaultDimUnit} · {country.distanceUnit}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Typical DIM Divisor
                  </p>
                  <p className="font-display font-bold text-base text-[#102A43] dark:text-white mt-0.5">
                    {country.defaultDivisor}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#64748B] dark:text-[#94A3B8] pt-2">
                <Info className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <p>
                  All calculations use your user-entered carrier rates, customs percentages, and
                  exchange rates—no fabricated live tariffs or guaranteed delivery times.
                </p>
              </div>
            </header>

            <ResponsiveAdSlot variant="320x50" viewport="mobile" />

            {/* Country-Locked Filterable Tool Grid */}
            <ToolExplorer
              baseTools={countryTools}
              initialCountry={country.slug}
              lockCountry
              bookmarkedSlugs={bookmarks}
              onToggleBookmark={toggleBookmark}
              showSavedToggle
              sectionId="country-tools"
              eyebrow={`${country.flag} ${country.name} Toolkit`}
              heading={`All ${countryTools.length} Tools Available for ${country.name}`}
            />

            <AdsterraBanner variant="300x250" />
            <AdsterraNativeBanner />

            {/* Switch to Other 9 Countries */}
            <section className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#102A43] dark:text-white mb-4">
                Switch to Another Country
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {otherCountries.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/country/${c.slug}/`}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] hover:border-[#0284C7] text-xs sm:text-sm font-medium text-[#102A43] dark:text-white transition-colors"
                  >
                    <span aria-hidden="true">{c.flag}</span>
                    <span className="truncate">{c.shortName}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Dedicated Desktop Sidebar (160x600) */}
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
