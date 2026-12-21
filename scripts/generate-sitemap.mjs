import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const DOMAIN = 'https://rajshippingbox.online';
const TODAY = new Date().toISOString().slice(0, 10);

function readFile(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

function extractCountries() {
  const src = readFile('src/data/countries.ts');
  const matches = [...src.matchAll(/slug:\s*'([a-z-]+)'/g)];
  return [...new Set(matches.map((m) => m[1]))];
}

function extractMainCategories() {
  const src = readFile('src/data/categories.ts');
  const arrayStart = src.indexOf('export const MAIN_CATEGORIES');
  const slice = arrayStart === -1 ? src : src.slice(arrayStart);
  const matches = [...slice.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g)];
  return [...new Set(matches.map((m) => m[1]))];
}

function extractPublishedBaseTools() {
  const src = readFile('src/data/tools.ts');
  const metaIndex = src.indexOf('const BASE_TOOL_META');
  if (metaIndex === -1) return [];
  const endIndex = src.indexOf('export const TOOLS', metaIndex);
  const metaSlice = endIndex === -1 ? src.slice(metaIndex) : src.slice(metaIndex, endIndex);
  const blockMatches = [
    ...metaSlice.matchAll(/'([a-z0-9-]+)':\s*\{([\s\S]*?)\n  \},/g),
  ];
  const slugs = [];
  for (const m of blockMatches) {
    const slug = m[1];
    const body = m[2];
    const statusMatch = body.match(/status:\s*'([a-z]+)'/);
    const status = statusMatch ? statusMatch[1] : 'published';
    if (status === 'published') {
      slugs.push(slug);
    }
  }
  return slugs;
}

function extractPublishedExtraTools(relPath) {
  const src = readFile(relPath);
  const entryRegex = /\n  \{\n([\s\S]*?)\n  \},/g;
  const slugs = [];
  let match;
  while ((match = entryRegex.exec(src)) !== null) {
    const body = match[1];
    const slugMatch = body.match(/\bslug:\s*'([a-z0-9-]+)'/);
    const statusMatch = body.match(/\bstatus:\s*'([a-z]+)'/);
    if (!slugMatch) continue;
    const status = statusMatch ? statusMatch[1] : 'published';
    if (status === 'published') {
      slugs.push(slugMatch[1]);
    }
  }
  return slugs;
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemap() {
  const countries = extractCountries();
  const categories = extractMainCategories();
  const baseSlugs = extractPublishedBaseTools();
  const extraSlugs1 = extractPublishedExtraTools('src/data/toolsExtra.ts');
  const extraSlugs2 = extractPublishedExtraTools('src/data/toolsExtra2.ts');
  const toolSlugs = [...new Set([...baseSlugs, ...extraSlugs1, ...extraSlugs2])];

  const entries = [
    { loc: `${DOMAIN}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${DOMAIN}/categories`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${DOMAIN}/shipping-tools`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${DOMAIN}/freight-tools`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${DOMAIN}/weight-calculators`, priority: '0.9', changefreq: 'weekly' },
  ];

  // 15 Main Categories
  for (const catSlug of categories) {
    entries.push({
      loc: `${DOMAIN}/category/${catSlug}`,
      priority: '0.88',
      changefreq: 'weekly',
    });
  }

  // 46 Published Tools
  for (const slug of toolSlugs) {
    entries.push({
      loc: `${DOMAIN}/tools/${slug}`,
      priority: '0.85',
      changefreq: 'monthly',
    });
  }

  // 10 Country Pages (only when published tools exist)
  if (toolSlugs.length > 0) {
    for (const country of countries) {
      entries.push({
        loc: `${DOMAIN}/country/${country}/`,
        priority: '0.8',
        changefreq: 'monthly',
      });
    }
  }

  const trustPaths = [
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
  ];
  for (const p of trustPaths) {
    entries.push({
      loc: `${DOMAIN}${p}`,
      priority: '0.4',
      changefreq: 'yearly',
    });
  }

  // De-duplicate URLs and enforce tools-only rule (never include saved/articles/guides/search)
  const seen = new Set();
  const filtered = entries.filter((item) => {
    if (seen.has(item.loc)) return false;
    if (/\/(articles|logistics-guides|search|saved)\b/i.test(item.loc)) return false;
    seen.add(item.loc);
    return true;
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...filtered.map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');

  const outPath = path.join(rootDir, 'public', 'sitemap.xml');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, xml, 'utf8');

  console.log(
    `[sitemap] Generated ${filtered.length} URLs (${toolSlugs.length} published tools, ${categories.length} categories, ${countries.length} countries) -> public/sitemap.xml`,
  );
}

buildSitemap();
