import React from 'react';
import { ArrowUpRight, Globe2, Network } from 'lucide-react';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';

interface NetworkGridProps {
  heading?: string;
  subtitle?: string;
  compact?: boolean;
  sectionId?: string;
}

export const NetworkGrid: React.FC<NetworkGridProps> = ({
  heading = 'Explore the RajToolBox Network',
  subtitle = 'Discover all 26 specialized online tool platforms built under RajToolBox Network, covering shipping, business, developer, education, technology, and everyday productivity.',
  compact = false,
  sectionId = 'rajtoolbox-network',
}) => {
  return (
    <section id={sectionId} className="space-y-5 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
            <Network className="w-3.5 h-3.5" />
            <span>Parent Ecosystem · 26 Platforms</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17113A] dark:text-white tracking-tight">
            {heading}
          </h2>
          <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-full px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(91,33,182,0.45)] transition-transform hover:scale-[1.02] whitespace-nowrap"
          style={{ background: 'linear-gradient(135deg, #5B21B6 0%, #3B0764 100%)' }}
        >
          <Globe2 className="w-4 h-4 text-[#FDBA74]" />
          <span>Visit RajToolBox.com</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Parent Network Hub Callout */}
      <div className="rounded-3xl border border-[#DDD6FE] dark:border-[#3D2470] bg-gradient-to-r from-[#F5F0FF] via-white to-[#FFF4EB] dark:from-[#1B0F38] dark:via-[#160B2F] dark:to-[#241335] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
            Parent Website Hub
          </p>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#17113A] dark:text-white">
            {PARENT_NETWORK.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-purple-200/80 max-w-2xl">
            {PARENT_NETWORK.description}
          </p>
        </div>
        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 rounded-full border border-[#5B21B6]/25 bg-white dark:bg-[#120826] px-4 py-2 text-xs font-bold text-[#5B21B6] dark:text-[#FDBA74] hover:border-[#FF7A18] hover:text-[#EA580C] transition-colors"
        >
          <span>rajtoolbox.com</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* All 26 Network Websites */}
      <div
        className={`grid gap-3 ${
          compact
            ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }`}
      >
        {RAJTOOLBOX_NETWORK.map((site) => {
          const Icon = site.icon;
          const cardClasses = `group relative flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 ${
            site.isCurrent
              ? 'border-[#FF7A18] bg-[#FFF8F3] dark:bg-[#2A1526] shadow-[0_8px_20px_-10px_rgba(234,88,12,0.35)]'
              : site.url
                ? 'border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] hover:-translate-y-0.5 hover:border-[#7C3AED] hover:shadow-[0_12px_24px_-12px_rgba(91,33,182,0.22)]'
                : 'border-dashed border-[#DDD6FE] dark:border-[#3D2470] bg-[#FAF8FF] dark:bg-[#140A2B]'
          }`;

          const inner = (
            <>
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      site.isCurrent
                        ? 'bg-gradient-to-br from-[#FF9E3D] to-[#EA580C] text-white shadow-sm'
                        : site.url
                          ? 'bg-[#EDE9FE] dark:bg-[#2D1859] text-[#5B21B6] dark:text-[#C4B5FD] group-hover:bg-[#5B21B6] group-hover:text-white transition-colors'
                          : 'bg-[#F1ECFA] dark:bg-[#241345] text-[#64748B] dark:text-purple-300/70'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" strokeWidth={2.2} />
                  </span>
                  {site.isCurrent ? (
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
                      Current
                    </span>
                  ) : site.url ? (
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#FF7A18] transition-colors shrink-0" />
                  ) : null}
                </div>

                <div>
                  <h3
                    className={`font-display font-extrabold leading-snug text-[#17113A] dark:text-white ${
                      compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]'
                    } ${site.url ? 'group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74]' : ''}`}
                  >
                    {site.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#5B21B6] dark:text-[#A78BFA] mt-0.5">
                    {site.category}
                  </p>
                  {!compact && (
                    <p className="text-xs text-[#64748B] dark:text-purple-200/75 leading-relaxed mt-1.5">
                      {site.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2.5 mt-2.5 border-t border-[#EDE9FE]/80 dark:border-[#2E1958] text-[11px] font-medium text-[#64748B] dark:text-purple-200/70 truncate">
                {site.url
                  ? site.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                  : site.statusNote || 'Official URL pending'}
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div key={site.id} className={cardClasses} aria-label={`${site.name} — official URL pending`}>
                {inner}
              </div>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target={site.isCurrent ? undefined : '_blank'}
              rel={site.isCurrent ? undefined : 'noopener noreferrer'}
              className={cardClasses}
            >
              {inner}
            </a>
          );
        })}
      </div>
    </section>
  );
};
