import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { COUNTRIES } from '../data/countries';
import { PUBLISHED_TOOLS } from '../data/tools';
import { BrandLogo } from './BrandLogo';

const POPULAR_TOOL_LINKS = [
  { label: 'Shipping Cost Calculator', to: '/tools/shipping-cost-calculator' },
  { label: 'Volumetric Weight Calculator', to: '/tools/volumetric-weight-calculator' },
  { label: 'CBM Calculator', to: '/tools/cbm-calculator' },
  { label: 'International Shipping Cost Calculator', to: '/tools/international-shipping-cost-calculator' },
  { label: 'Pallet Load Calculator', to: '/tools/pallet-load-calculator' },
  { label: 'Import Duty Calculator', to: '/tools/import-duty-calculator' },
  { label: 'Shipping Rate Comparison', to: '/tools/shipping-rate-comparison-calculator' },
];

const INFO_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#0F2133] border-t border-[#DCE7F1] dark:border-[#1E3A52] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-base text-[#102A43] dark:text-slate-200 font-medium">
              "{SITE_CONFIG.tagline}"
            </p>
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              Tools-only international shipping and logistics utility platform featuring{' '}
              {PUBLISHED_TOOLS.length} free browser-based calculators, converters, planners, and
              generators across 10 countries. All calculations run locally in your browser.
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              Looking for detailed shipping tutorials or logistics guides? Educational guides are
              published separately on <strong>RajShippingBox.info</strong>.
            </p>
            <div className="space-y-2.5 pt-1 text-sm">
              <div className="flex items-center gap-2.5 text-[#102A43] dark:text-slate-200">
                <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="underline underline-offset-4 decoration-[#DCE7F1] hover:text-[#075985] dark:hover:text-[#38BDF8] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#64748B] dark:text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>
                  Founder:{' '}
                  <strong className="font-medium text-[#102A43] dark:text-slate-200">
                    {SITE_CONFIG.founder}
                  </strong>{' '}
                  · {SITE_CONFIG.parentNetwork}
                </span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#075985] dark:text-[#38BDF8] mb-4">
              Tool Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={cat.route}
                    className="text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/shipping-tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#075985] dark:text-[#38BDF8] hover:text-[#F97316] transition-colors"
                >
                  <span>View All {PUBLISHED_TOOLS.length} Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#075985] dark:text-[#38BDF8] mb-4">
              Popular Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {POPULAR_TOOL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#075985] dark:text-[#38BDF8] mb-4">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {INFO_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 10-Country Quick Navigation Strip */}
        <div className="mt-10 pt-6 border-t border-[#DCE7F1] dark:border-[#1E3A52]">
          <p className="font-display text-xs font-bold tracking-wider uppercase text-[#075985] dark:text-[#38BDF8] mb-3">
            Explore by Country
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="inline-flex items-center gap-1.5 text-[#64748B] dark:text-[#94A3B8] hover:text-[#075985] dark:hover:text-[#38BDF8] transition-colors"
              >
                <span aria-hidden="true">{country.flag}</span>
                <span>{country.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DCE7F1] dark:border-[#1E3A52] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.parentNetwork}). Founded by{' '}
            {SITE_CONFIG.founder}.
          </p>
          <p>
            All calculations provide estimates only. Verify final tariffs, duties, and transit
            schedules with your carrier or customs broker.
          </p>
        </div>
      </div>
    </footer>
  );
};
