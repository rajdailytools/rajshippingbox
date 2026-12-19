import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, Globe2, Search, X } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { DEFAULT_FILTER_STATE, filterAndSortTools } from '../utils/toolFilter';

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

  const matchedCountries = useMemo(() => {
    if (!trimmed) return [];
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.shortName.toLowerCase().includes(trimmed) ||
        c.currency.toLowerCase().includes(trimmed) ||
        c.isoCode.toLowerCase() === trimmed,
    );
  }, [trimmed]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchedTools.length > 0) {
      navigate(`/tools/${matchedTools[0].slug}`);
      onClose();
    } else if (matchedCountries.length > 0) {
      navigate(`/country/${matchedCountries[0].slug}/`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1726]/65 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search shipping tools and countries"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE7F1] dark:border-[#1E3A52]"
        >
          <Search className="w-5 h-5 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shipping calculators, courier tools, freight and delivery utilities..."
            className="w-full bg-transparent text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none text-sm sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#102A43] dark:hover:text-white hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#102A43] dark:hover:text-white hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedCountries.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8] px-2 mb-2">
                COUNTRIES ({matchedCountries.length})
              </p>
              <div className="space-y-1">
                {matchedCountries.map((country) => (
                  <Link
                    key={country.slug}
                    to={`/country/${country.slug}/`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0 text-lg">
                        {country.flag}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] truncate">
                          {country.name} Shipping Tools
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {country.unitSystemSummary}
                        </div>
                      </div>
                    </div>
                    <Globe2 className="w-4 h-4 text-[#64748B] shrink-0 group-hover:text-[#0284C7]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedTools.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8] px-2 mb-2">
                {trimmed ? `TOOLS (${matchedTools.length})` : `POPULAR TOOLS (${PUBLISHED_TOOLS.length} TOTAL)`}
              </p>
              <div className="space-y-1">
                {matchedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#075985]/10 dark:bg-[#0284C7]/20 text-[#075985] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                        <Calculator className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {tool.toolType} · {tool.filterCategories[0]} · {tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0 group-hover:text-[#0284C7]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedTools.length === 0 && matchedCountries.length === 0 && (
            <div className="text-center py-8 space-y-2">
              <p className="font-display font-semibold text-sm text-[#102A43] dark:text-white">
                No matching shipping tools found for "{query}".
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Try keywords like volumetric, CBM, pallet, insurance, duty, fuel, or a country name.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
