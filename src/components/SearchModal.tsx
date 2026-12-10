import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Search, X } from 'lucide-react';
import { TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';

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
    if (!trimmed) return TOOLS.slice(0, 6);
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(trimmed) ||
        t.description.toLowerCase().includes(trimmed) ||
        t.categoryTag.toLowerCase().includes(trimmed),
    ).slice(0, 8);
  }, [trimmed]);

  const matchedArticles = useMemo(() => {
    if (!trimmed) return ARTICLES.slice(0, 4);
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.summary.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed),
    ).slice(0, 6);
  }, [trimmed]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchedTools.length > 0) {
      navigate(`/tools/${matchedTools[0].slug}`);
      onClose();
    } else if (matchedArticles.length > 0) {
      navigate(`/articles/${matchedArticles[0].slug}`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#081522]/60 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools and articles"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE6EE] dark:border-[#1E3A52] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE6EE] dark:border-[#1E3A52]"
        >
          <Search className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 18 shipping calculators & 30 logistics guides..."
            className="w-full bg-transparent text-[#172B3A] dark:text-white placeholder:text-[#64748B] focus:outline-none text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#102A43] dark:hover:text-white hover:bg-[#F4F8FB] dark:hover:bg-[#162D45]"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedTools.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8] px-2 mb-2">
                {trimmed ? `TOOLS (${matchedTools.length})` : 'POPULAR SHIPPING TOOLS'}
              </p>
              <div className="space-y-1">
                {matchedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#0F766E]/10 dark:bg-[#0F766E]/25 text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                        <Calculator className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[#172B3A] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0 group-hover:text-[#0F766E]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedArticles.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8] px-2 mb-2">
                {trimmed ? `ARTICLES (${matchedArticles.length})` : 'LOGISTICS GUIDES'}
              </p>
              <div className="space-y-1">
                {matchedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/articles/${article.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F4F8FB] dark:hover:bg-[#162D45] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#F59E0B]/15 text-[#B45309] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-[#172B3A] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] truncate">
                          {article.title}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {article.category} · {article.readMinutes} min read
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0 group-hover:text-[#0F766E]" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedTools.length === 0 && matchedArticles.length === 0 && (
            <div className="text-center py-8 text-sm text-[#64748B] dark:text-[#94A3B8]">
              No matching shipping tools or logistics articles found for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
