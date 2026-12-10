export interface ArticleSubSection {
  h3: string;
  body: string;
}

export interface ArticleSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  subSections?: ArticleSubSection[];
}

export interface ArticleDefinition {
  id: number;
  slug: string;
  title: string;
  category:
    | 'Shipping Basics'
    | 'Freight & Containers'
    | 'Customs & Compliance'
    | 'Packing & Operations'
    | 'E-commerce & Business';
  readMinutes: number;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  sections: ArticleSection[];
  exampleNote?: string;
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  faqs?: { question: string; answer: string }[];
}

import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3 } from './articlesPart3';

export const ARTICLES: ArticleDefinition[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export const ARTICLE_BY_SLUG: Record<string, ArticleDefinition> = Object.fromEntries(
  ARTICLES.map((article) => [article.slug, article]),
);

export const ARTICLE_CATEGORIES = [
  'All Articles',
  'Shipping Basics',
  'Freight & Containers',
  'Customs & Compliance',
  'Packing & Operations',
  'E-commerce & Business',
] as const;
