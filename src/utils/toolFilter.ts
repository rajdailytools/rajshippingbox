import type { CountrySlug } from '../data/countries';
import type { MainCategorySlug } from '../data/categories';
import type {
  FilterCategory,
  PackageType,
  ToolType,
  TransportMode,
} from '../data/siteConfig';
import {
  TOOL_MAIN_CATEGORIES,
  getCategoryKeywordsForTool,
  type ToolDefinition,
} from '../data/tools';

export type SortOption = 'relevant' | 'recent' | 'alpha';

export interface ToolFilterState {
  query: string;
  country: 'all' | CountrySlug;
  mainCategory?: 'all' | MainCategorySlug;
  filterCategory: 'all' | FilterCategory;
  transportMode: 'all' | TransportMode;
  toolType: 'All Tools' | ToolType;
  packageType: 'all' | PackageType;
  sortBy: SortOption;
}

export const DEFAULT_FILTER_STATE: ToolFilterState = {
  query: '',
  country: 'all',
  mainCategory: 'all',
  filterCategory: 'all',
  transportMode: 'all',
  toolType: 'All Tools',
  packageType: 'all',
  sortBy: 'relevant',
};

function scoreTool(tool: ToolDefinition, q: string): number {
  if (!q) return tool.featured ? 10 : 1;
  const name = tool.name.toLowerCase();
  const desc = tool.description.toLowerCase();
  const tag = tool.categoryTag.toLowerCase();
  const type = tool.toolType.toLowerCase();
  const keywords = tool.keywords.map((k) => k.toLowerCase());
  const cats = tool.filterCategories.map((c) => c.toLowerCase());
  const mainCatWords = getCategoryKeywordsForTool(tool.slug).map((c) => c.toLowerCase());
  const modes = tool.transportModes.map((m) => m.toLowerCase());
  const pkgs = tool.packageTypes.map((p) => p.toLowerCase());
  const countries = tool.countries.map((c) => c.toLowerCase());

  if (name === q) return 120;
  if (name.startsWith(q)) return 95;
  if (name.includes(q)) return 75;
  if (keywords.some((k) => k === q)) return 65;
  if (keywords.some((k) => k.includes(q))) return 50;
  if (mainCatWords.some((c) => c.includes(q))) return 42;
  if (cats.some((c) => c.includes(q))) return 38;
  if (modes.some((m) => m.includes(q)) || pkgs.some((p) => p.includes(q))) return 30;
  if (type.includes(q) || tag.includes(q)) return 26;
  if (countries.some((c) => c.includes(q))) return 22;
  if (desc.includes(q)) return 18;

  // Token-level match for multi-word queries
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const haystack = `${name} ${desc} ${tag} ${type} ${keywords.join(' ')} ${cats.join(' ')} ${mainCatWords.join(' ')} ${modes.join(' ')} ${pkgs.join(' ')} ${countries.join(' ')}`;
    if (tokens.every((tok) => haystack.includes(tok))) return 40;
  }

  return 0;
}

export function filterAndSortTools(
  tools: ToolDefinition[],
  state: ToolFilterState,
): ToolDefinition[] {
  const q = state.query.trim().toLowerCase();

  const matched = tools
    .filter((tool) => tool.status === 'published')
    .filter((tool) => state.country === 'all' || tool.countries.includes(state.country))
    .filter(
      (tool) =>
        !state.mainCategory ||
        state.mainCategory === 'all' ||
        (TOOL_MAIN_CATEGORIES[tool.slug] ?? []).includes(state.mainCategory),
    )
    .filter(
      (tool) =>
        state.filterCategory === 'all' || tool.filterCategories.includes(state.filterCategory),
    )
    .filter(
      (tool) =>
        state.transportMode === 'all' || tool.transportModes.includes(state.transportMode),
    )
    .filter(
      (tool) => state.toolType === 'All Tools' || tool.toolType === state.toolType,
    )
    .filter(
      (tool) => state.packageType === 'all' || tool.packageTypes.includes(state.packageType),
    )
    .map((tool) => ({ tool, score: scoreTool(tool, q) }))
    .filter(({ score }) => !q || score > 0);

  matched.sort((a, b) => {
    if (state.sortBy === 'alpha') {
      return a.tool.name.localeCompare(b.tool.name);
    }
    if (state.sortBy === 'recent') {
      if (b.tool.addedOrder !== a.tool.addedOrder) {
        return b.tool.addedOrder - a.tool.addedOrder;
      }
      return a.tool.name.localeCompare(b.tool.name);
    }
    // Most Relevant
    if (q && b.score !== a.score) return b.score - a.score;
    if (a.tool.featured !== b.tool.featured) return a.tool.featured ? -1 : 1;
    return a.tool.addedOrder - b.tool.addedOrder;
  });

  return matched.map(({ tool }) => tool);
}

export function countActiveFilters(state: ToolFilterState): number {
  let count = 0;
  if (state.query.trim()) count++;
  if (state.country !== 'all') count++;
  if (state.mainCategory && state.mainCategory !== 'all') count++;
  if (state.filterCategory !== 'all') count++;
  if (state.transportMode !== 'all') count++;
  if (state.toolType !== 'All Tools') count++;
  if (state.packageType !== 'all') count++;
  return count;
}

export function getSearchSuggestions(
  tools: ToolDefinition[],
  query: string,
  limit = 6,
): ToolDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return filterAndSortTools(tools, {
    ...DEFAULT_FILTER_STATE,
    query: q,
    sortBy: 'relevant',
  }).slice(0, limit);
}
