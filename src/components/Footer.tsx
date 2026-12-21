import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MAIN_CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { PUBLISHED_TOOLS } from '../data/tools';
import { BrandLogo } from './BrandLogo';

const POPULAR_TOOL_LINKS = [
  { label: 'Shipping Cost Calculator', to: '/tools/shipping-cost-calculator' },
  { label: 'Volumetric Weight Calculator', to: '/tools/volumetric-weight-calculator' },
  { label: 'CBM Calculator', to: '/tools/cbm-calculator' },
  { label: 'Sea Freight Calculator', to: '/tools/sea-freight-calculator' },
  { label: 'Air Freight Calculator', to: '/tools/air-freight-calculator' },
  { label: 'FCL vs LCL Comparison', to: '/tools/fcl-vs-lcl-comparison-calculator' },
  { label: 'Import Duty Calculator', to: '/tools/import-duty-calculator' },
  { label: 'Shipping Rate Comparison', to: '/tools/shipping-rate-comparison-calculator' },
];

const INFO_LINKS = [
  { label: 'All 15 Categories', to: '/categories' },
  { label: 'Saved Tools', to: '/saved' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#140A2B] border-t border-[#E9DDFB] dark:border-[#331D5E] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo showSubtitle />
            </Link>
            <p className="text-base text-[#17113A] dark:text-purple-100 font-semibold">
              "{SITE_CONFIG.tagline}"
            </p>
            <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
              International tools-only shipping, freight, and logistics platform featuring{' '}
              {PUBLISHED_TOOLS.length} free browser-based calculators, converters, planners, and
              generators across 15 categories and 10 countries.
            </p>
            <p className="text-xs text-[#64748B] dark:text-purple-200/70 leading-relaxed">
              Detailed shipping tutorials and logistics guides are published separately on{' '}
              <strong className="text-[#5B21B6] dark:text-[#FDBA74]">RajShippingBox.info</strong>.
            </p>
            <div className="space-y-2.5 pt-1 text-sm">
              <div className="flex items-center gap-2.5 text-[#17113A] dark:text-purple-100">
                <Mail className="w-4 h-4 text-[#5B21B6] dark:text-[#A78BFA] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="underline underline-offset-4 decoration-[#E9DDFB] hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#64748B] dark:text-purple-200/75">
                <ShieldCheck className="w-4 h-4 text-[#FF7A18] shrink-0" />
                <span>
                  Founder:{' '}
                  <strong className="font-semibold text-[#17113A] dark:text-white">
                    {SITE_CONFIG.founder}
                  </strong>{' '}
                  · {SITE_CONFIG.parentNetwork}
                </span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Popular Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {MAIN_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-bold text-[#5B21B6] dark:text-[#FDBA74] hover:text-[#FF7A18] transition-colors"
                >
                  <span>View All 15 Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Popular Tools
            </h3>
            <ul className="space-y-2 text-sm">
              {POPULAR_TOOL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Platform &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm">
              {INFO_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 10-Country Quick Navigation Strip */}
        <div className="mt-10 pt-6 border-t border-[#E9DDFB] dark:border-[#331D5E]">
          <p className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-3">
            Explore by Country
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="inline-flex items-center gap-1.5 text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors"
              >
                <span aria-hidden="true">{country.flag}</span>
                <span>{country.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E9DDFB] dark:border-[#331D5E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-purple-200/70">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.parentNetwork}). Founded by{' '}
            {SITE_CONFIG.founder}.
          </p>
          <p>
            All calculations provide transparent estimates only. Verify final tariffs, duties, and
            transit schedules with your carrier or customs broker.
          </p>
        </div>
      </div>
    </footer>
  );
};
