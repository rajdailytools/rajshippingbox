import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ARTICLES } from '../data/articles';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';
import { PUBLISHED_TOOLS } from '../data/tools';
import { BrandLogo } from './BrandLogo';

const PLATFORM_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Tools', to: '/shipping-tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'Guides', to: '/guides/' },
  { label: 'About', to: '/about/' },
  { label: 'Saved Tools', to: '/saved' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Contact', to: '/contact/' },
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
              International shipping, freight, and logistics tools platform featuring{' '}
              {PUBLISHED_TOOLS.length} free browser-based calculators, converters, planners, and{' '}
              {ARTICLES.length} practical guides across 15 categories.
            </p>
            <div className="space-y-2.5 pt-1 text-sm">
              <div className="flex items-center gap-2.5 text-[#17113A] dark:text-purple-100">
                <Mail className="w-4 h-4 text-[#5B21B6] dark:text-[#A78BFA] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="underline underline-offset-4 decoration-[#E9DDFB] hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#64748B] dark:text-purple-200/75">
                <ShieldCheck className="w-4 h-4 text-[#FF7A18] shrink-0" />
                <span>
                  Founder:{' '}
                  <Link
                    to="/about-founder/"
                    className="font-semibold text-[#17113A] dark:text-white hover:text-[#5B21B6] dark:hover:text-[#FDBA74]"
                  >
                    {SITE_CONFIG.founder}
                  </Link>{' '}
                  · {SITE_CONFIG.parentNetwork}
                </span>
              </div>
            </div>
          </div>

          {/* Platform Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((item) => (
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

          {/* Founder Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Founder
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/about-founder/"
                  className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                >
                  About Founder
                </Link>
              </li>
              <li>
                <Link
                  to="/about-founder/"
                  className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                >
                  Founder Profile
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors"
                >
                  <span>RajToolBox Network</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <Link
                  to="/contact/"
                  className="text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-white transition-colors"
                >
                  Contact Form
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors"
                >
                  <span>Parent Hub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA] mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {LEGAL_LINKS.map((item) => (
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

        {/* Our Network — All 26 Official RajToolBox Network Websites */}
        <div className="mt-10 pt-6 border-t border-[#E9DDFB] dark:border-[#331D5E] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA]">
              Our Network ({RAJTOOLBOX_NETWORK.length} Websites)
            </p>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#EA580C] dark:text-[#FDBA74] hover:underline"
            >
              <span>Parent Network: rajtoolbox.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {RAJTOOLBOX_NETWORK.map((site) => {
              if (!site.url) {
                return (
                  <span
                    key={site.id}
                    className="text-[#64748B]/75 dark:text-purple-200/50 cursor-default"
                    title="Official URL pending verification"
                  >
                    {site.name} (pending)
                  </span>
                );
              }
              return (
                <a
                  key={site.id}
                  href={site.url}
                  target={site.isCurrent ? undefined : '_blank'}
                  rel={site.isCurrent ? undefined : 'noopener noreferrer'}
                  className={
                    site.isCurrent
                      ? 'font-bold text-[#EA580C] dark:text-[#FDBA74]'
                      : 'text-[#64748B] dark:text-purple-200/75 hover:text-[#5B21B6] dark:hover:text-[#FDBA74] transition-colors'
                  }
                >
                  {site.name}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E9DDFB] dark:border-[#331D5E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-purple-200/70">
          <p>© 2026 RajShippingBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>
            All calculations provide transparent estimates only. Verify final tariffs, duties, and
            transit schedules with your carrier or customs broker.
          </p>
        </div>
      </div>
    </footer>
  );
};
