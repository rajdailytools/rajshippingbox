import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { ToolDefinition } from '../data/tools';
import { ToolOrb3D } from './CircularBadge3D';

interface ToolCardProps {
  tool: ToolDefinition;
  bookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  bookmarked = false,
  onToggleBookmark,
}) => {
  return (
    <article className="group bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] shadow-[0_6px_22px_-12px_rgba(91,33,182,0.18)] hover:shadow-[0_14px_30px_-14px_rgba(91,33,182,0.28)] hover:border-[#C4B5FD] dark:hover:border-[#7C3AED] hover:-translate-y-0.5 transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Top Row: Circular 3D icon orb left, Category label + Bookmark right */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="transition-transform duration-200 group-hover:scale-105">
            <ToolOrb3D icon={tool.icon} seedKey={tool.slug} size="md" />
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-[11px] font-extrabold tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
              {tool.categoryTag}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onToggleBookmark(tool.slug);
                }}
                aria-label={bookmarked ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
                title={bookmarked ? 'Saved to bookmarks' : 'Bookmark tool'}
                className={`p-1.5 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] cursor-pointer ${
                  bookmarked
                    ? 'border-[#FF7A18] text-[#EA580C] bg-[#FFF2E8] dark:bg-[#3A1C0A] dark:text-[#FDBA74]'
                    : 'border-transparent text-[#64748B] dark:text-purple-200/70 hover:text-[#5B21B6] dark:hover:text-white hover:bg-[#FAF8FF] dark:hover:bg-[#251348]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Title & 2-line Description */}
        <Link
          to={`/tools/${tool.slug}`}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-md"
        >
          <h3 className="font-display text-base sm:text-lg font-extrabold text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] transition-colors mb-1.5 leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </Link>

        {/* Quiet inline metadata */}
        <p className="text-[11.5px] text-[#64748B] dark:text-purple-200/65 mt-3 truncate">
          {tool.toolType} · {tool.transportModes.slice(0, 3).join(', ')} · 10 countries
        </p>
      </div>

      {/* Footer row */}
      <div className="pt-4 mt-4 border-t border-[#EDE9FE] dark:border-[#2E1958] flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B21B6] dark:text-[#C4B5FD] hover:text-[#FF7A18] dark:hover:text-[#FDBA74] transition-colors"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FF9E3D] to-[#EA580C] text-white shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
