import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { ToolDefinition } from '../data/tools';
import { ToolOrb3D } from './CircularBadge3D';

interface CircularToolCardProps {
  tool: ToolDefinition;
  isSaved?: boolean;
  onToggleSave?: (slug: string) => void;
  compact?: boolean;
}

/**
 * Circular 3D tool card used consistently inside Category pages,
 * Popular/Recent circular sections, and Saved Tools.
 */
export const CircularToolCard: React.FC<CircularToolCardProps> = ({
  tool,
  isSaved = false,
  onToggleSave,
  compact = false,
}) => {
  return (
    <article className="group relative flex h-full flex-col items-center rounded-3xl border border-[#E9DDFB] bg-white p-5 text-center shadow-[0_8px_24px_-10px_rgba(91,33,182,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C4B5FD] hover:shadow-[0_16px_32px_-12px_rgba(91,33,182,0.24)] dark:border-[#331D5E] dark:bg-[#1A0E33] dark:hover:border-[#7C3AED]">
      {onToggleSave && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleSave(tool.slug);
          }}
          aria-label={isSaved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
          className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
            isSaved
              ? 'border-[#FF7A18] bg-[#FFF2E8] text-[#EA580C] dark:bg-[#3A1C0A] dark:text-[#FDBA74]'
              : 'border-[#E9DDFB] bg-[#FAF8FF] text-[#64748B] hover:border-[#5B21B6] hover:text-[#5B21B6] dark:border-[#331D5E] dark:bg-[#130927] dark:text-purple-200/70'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      )}

      <Link
        to={`/tools/${tool.slug}`}
        className="flex h-full w-full flex-col items-center"
      >
        <div className="mb-3.5 transition-transform duration-300 group-hover:scale-105">
          <ToolOrb3D icon={tool.icon} seedKey={tool.slug} size={compact ? 'md' : 'lg'} />
        </div>

        <h3 className="font-display text-[15px] font-extrabold leading-snug text-[#17113A] transition-colors group-hover:text-[#5B21B6] dark:text-white dark:group-hover:text-[#FDBA74]">
          {tool.name}
        </h3>

        {!compact && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B] dark:text-purple-200/75">
            {tool.description}
          </p>
        )}

        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(91,33,182,0.45)] transition-all group-hover:from-[#FF7A18] group-hover:to-[#EA580C] group-hover:shadow-[0_6px_14px_-4px_rgba(234,88,12,0.48)]">
            Open Tool
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
};
