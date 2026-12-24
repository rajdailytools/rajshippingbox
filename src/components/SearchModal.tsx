import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { PUBLISHED_TOOLS, getCategoryToolCount } from '../data/tools';
import { MAIN_CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { DEFAULT_FILTER_STATE, filterAndSortTools } from '../utils/toolFilter';
import { CategoryOrb3D, ToolOrb3D } from './CircularBadge3D';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchedTools = useMemo(() => {
    if (!trimmed) return PUBLISHED_TOOLS.slice(0, 8);
    return filterAndSortTools(PUBLISHED_TOOLS, {
      ...DEFAULT_FILTER_STATE,
      query: trimmed,
    }).slice(0, 12);
  }, [trimmed]);

  const matchedCategories = useMemo(() => {
    if (!trimmed) return MAIN_CATEGORIES.slice(0, 4);
    return MAIN_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.shortName.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed),
    );
  }, [trimmed]);

  const matchedGuides = useMemo(() => {
    if (!trimmed) return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.summary.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed),
    ).slice(0, 5);
  }, [trimmed]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchedTools.length > 0) {
      navigate(`/tools/${matchedTools[0].slug}`);
      onClose();
    } else if (matchedCategories.length > 0) {
      navigate(`/category/${matchedCategories[0].slug}`);
      onClose();
    } else if (matchedGuides.length > 0) {
      navigate(`/guides/${matchedGuides[0].slug}`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#100722]/70 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search shipping tools, categories and guides"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E9DDFB] dark:border-[#331D5E]"
        >
          <Search className="w-5 h-5 text-[#5B21B6] dark:text-[#A78BFA] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shipping tools, categories or guides..."
            className="w-full bg-transparent text-[#17113A] dark:text-white placeholder:text-[#64748B] focus:outline-none text-sm sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-[#64748B] hover:text-[#17113A] dark:hover:text-white hover:bg-[#FAF8FF] dark:hover:bg-[#251348] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full text-[#64748B] hover:text-[#17113A] dark:hover:text-white hover:bg-[#FAF8FF] dark:hover:bg-[#251348] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[68vh] overflow-y-auto p-4 space-y-5">
          {matchedCategories.length > 0 && (
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-[#5B21B6] dark:text-[#A78BFA] px-2 mb-2 uppercase">
                {trimmed ? `Categories (${matchedCategories.length})` : 'Popular Categories (15 Total)'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2 rounded-2xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348] transition-colors group"
                  >
                    <CategoryOrb3D category={cat} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-bold text-sm text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] truncate">
                        {cat.name}
                      </div>
                      <div className="text-[11.5px] text-[#64748B] dark:text-purple-200/70">
                        {getCategoryToolCount(cat.slug)} published tools
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedTools.length > 0 && (
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-[#5B21B6] dark:text-[#A78BFA] px-2 mb-2 uppercase">
                {trimmed ? `Tools (${matchedTools.length})` : `Popular Tools (${PUBLISHED_TOOLS.length} Total)`}
              </p>
              <div className="space-y-1">
                {matchedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ToolOrb3D icon={tool.icon} seedKey={tool.slug} size="xs" />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-purple-200/70 truncate">
                          {tool.toolType} · {tool.filterCategories[0]}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#FF7A18] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedGuides.length > 0 && (
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-[#5B21B6] dark:text-[#A78BFA] px-2 mb-2 uppercase">
                Shipping &amp; Logistics Guides ({matchedGuides.length})
              </p>
              <div className="space-y-1">
                {matchedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/guides/${guide.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FAF8FF] dark:hover:bg-[#251348] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#EDE9FE] dark:bg-[#2D1859] text-[#5B21B6] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] truncate">
                          {guide.title}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-purple-200/70 truncate">
                          {guide.category} · {guide.readMinutes} min read
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#FF7A18] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedTools.length === 0 && matchedCategories.length === 0 && matchedGuides.length === 0 && (
            <div className="text-center py-8 space-y-2">
              <p className="font-display font-bold text-sm text-[#17113A] dark:text-white">
                No matches found for "{query}".
              </p>
              <p className="text-xs text-[#64748B] dark:text-purple-200/70">
                Try keywords like volumetric, CBM, sea freight, air cargo, customs duty, container, or billing guide.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
