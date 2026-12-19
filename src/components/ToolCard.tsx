import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  Box,
  Boxes,
  Calculator,
  Calendar,
  ClipboardCheck,
  Clock,
  Coins,
  Container,
  FileText,
  Fuel,
  GitCompare,
  Globe,
  Home,
  Landmark,
  Layers,
  MapPin,
  Package,
  PackageCheck,
  Printer,
  Receipt,
  Route,
  Ruler,
  Scale,
  Shield,
  Ship,
  TrendingUp,
  Truck,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { ToolDefinition, ToolIconName } from '../data/tools';

const ICON_MAP: Record<ToolIconName, React.ComponentType<{ className?: string }>> = {
  Calculator,
  Globe,
  Truck,
  Box,
  Scale,
  Ship,
  Container,
  Boxes,
  ArrowLeftRight,
  Calendar,
  Clock,
  MapPin,
  Landmark,
  Receipt,
  Package,
  Printer,
  BookmarkCheck,
  TrendingUp,
  Home,
  Zap,
  Shield,
  Ruler,
  Layers,
  Route,
  Fuel,
  Warehouse,
  BarChart3,
  Coins,
  FileText,
  ClipboardCheck,
  GitCompare,
  PackageCheck,
};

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
  const Icon = ICON_MAP[tool.icon] || Calculator;

  return (
    <article className="group bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] shadow-sm hover:shadow-md hover:border-[#0284C7]/55 dark:hover:border-[#38BDF8]/45 transition-all duration-200 p-6 flex flex-col justify-between">
      <div>
        {/* Top Row: Soft-tinted icon box left, Category label + Bookmark right — exact RajToolBox layout */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#075985]/10 dark:bg-[#0284C7]/20 text-[#075985] dark:text-[#38BDF8] flex items-center justify-center shrink-0 group-hover:bg-[#075985] group-hover:text-white transition-colors duration-200">
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs font-semibold tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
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
                className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer ${
                  bookmarked
                    ? 'text-[#F97316] bg-[#F97316]/10'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white hover:bg-[#F1F7FC] dark:hover:bg-[#162D45]'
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
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md"
        >
          <h3 className="font-display text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] transition-colors mb-2 leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </Link>

        {/* Quiet inline metadata (zero pill clutter) */}
        <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] mt-3 truncate">
          {tool.toolType} · {tool.transportModes.slice(0, 3).join(', ')} · 10 countries
        </p>
      </div>

      {/* Hairline divider + Footer row matching RajToolBox exactly */}
      <div className="pt-4 mt-4 border-t border-[#DCE7F1]/80 dark:border-[#1E3A52] flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075985] dark:text-[#38BDF8] hover:text-[#F97316] dark:hover:text-[#FBBF24] transition-colors"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <span className="text-xs font-semibold tracking-wider text-[#16A34A] dark:text-[#4ADE80]">
          100% FREE
        </span>
      </div>
    </article>
  );
};
