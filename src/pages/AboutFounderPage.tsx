import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Globe2,
  GraduationCap,
  Layers,
  Mail,
  Package,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkGrid } from '../components/NetworkGrid';
import { SeoHead } from '../components/SeoHead';

const INTERESTS = [
  {
    title: 'Website Development',
    description: 'Building clean, responsive, and accessible web interfaces focused on everyday usability.',
    icon: Code2,
  },
  {
    title: 'Web Technologies',
    description: 'Exploring modern browser capabilities that allow practical calculators and utilities to run locally.',
    icon: Globe2,
  },
  {
    title: 'Digital Platform Development',
    description: 'Organizing focused online tool platforms under the unified RajToolBox Network ecosystem.',
    icon: Layers,
  },
  {
    title: 'Technology Innovation',
    description: 'Turning complex formulas and everyday workflows into clear, approachable online tools.',
    icon: Sparkles,
  },
];

export const AboutFounderPage: React.FC = () => {
  const canonicalPath = '/about-founder/';
  const fullUrl = `${SITE_CONFIG.domain}${canonicalPath}`;
  const photoUrl = `${SITE_CONFIG.domain}${SITE_CONFIG.founderPhoto}`;

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
      url: fullUrl,
      mainEntity: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
        jobTitle: SITE_CONFIG.founderRole,
        email: `mailto:${SITE_CONFIG.email}`,
        image: photoUrl,
        url: fullUrl,
        alumniOf: undefined,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: SITE_CONFIG.founderQualification,
        },
        knowsAbout: [
          'Website Development',
          'Web Technologies',
          'Digital Platform Development',
          'Technology Innovation',
        ],
        worksFor: {
          '@type': 'Organization',
          name: SITE_CONFIG.parentNetwork,
          url: SITE_CONFIG.parentWebsite,
        },
        sameAs: [SITE_CONFIG.parentWebsite, `${SITE_CONFIG.domain}/`],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_CONFIG.founder,
      description:
        'Founder of RajToolBox Network with a B.Sc. Physics qualification, focused on website development, web technologies, digital platform development, and technology innovation.',
      jobTitle: SITE_CONFIG.founderRole,
      image: photoUrl,
      url: fullUrl,
      sameAs: [SITE_CONFIG.parentWebsite, `${SITE_CONFIG.domain}/`],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.parentNetwork,
      url: SITE_CONFIG.parentWebsite,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
        url: fullUrl,
      },
      email: SITE_CONFIG.email,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.domain}/`,
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentNetwork,
        url: SITE_CONFIG.parentWebsite,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.domain}/about/` },
        { '@type': 'ListItem', position: 3, name: 'About Founder', item: fullUrl },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Meet Raj Singh Sengar, founder of RajToolBox Network, a digital platform network focused on useful online tools, technology and innovation."
        path={canonicalPath}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'About', to: '/about/' },
            { label: 'About Founder' },
          ]}
        />

        {/* Hero Profile Card */}
        <section className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-gradient-to-br from-white via-[#F6F0FF] to-[#FFF4EB] dark:from-[#1A0E33] dark:via-[#211044] dark:to-[#241335] p-6 sm:p-10 shadow-[0_14px_34px_-16px_rgba(91,33,182,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Real Uploaded Founder Photograph */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[290px] aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white dark:border-[#3D2470] shadow-[0_18px_38px_-14px_rgba(59,7,100,0.4)] bg-[#EDE9FE]">
                <img
                  src={SITE_CONFIG.founderPhoto}
                  alt={SITE_CONFIG.founderPhotoAlt}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            {/* Founder Introduction */}
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#FF7A18] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.founderQualification} · {SITE_CONFIG.founderRole}</span>
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#17113A] dark:text-white leading-tight">
                  {SITE_CONFIG.founder}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[#5B21B6] dark:text-[#FDBA74]">
                  Founder of {SITE_CONFIG.parentNetwork} &amp; Creator of {SITE_CONFIG.name}
                </p>
              </div>

              <div className="space-y-3.5 text-[15.5px] leading-relaxed text-[#17113A] dark:text-purple-100/90 max-w-2xl">
                <p>
                  <strong>{SITE_CONFIG.founder}</strong> is the founder of{' '}
                  <strong>{SITE_CONFIG.parentNetwork}</strong>, a digital platform network created
                  to bring practical, easy-to-use online tools together across focused topic areas.
                </p>
                <p>
                  With a qualification in <strong>{SITE_CONFIG.founderQualification}</strong>, his
                  interests center on website development, web technologies, digital platform
                  development, and technology innovation. Through{' '}
                  <strong>{SITE_CONFIG.name}</strong>, he aims to help individuals, online sellers,
                  and businesses run transparent shipping, freight, package weight, and logistics
                  calculations directly in the browser.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(91,33,182,0.45)] transition-transform hover:scale-[1.02]"
                  style={{ background: 'linear-gradient(135deg, #5B21B6 0%, #3B0764 100%)' }}
                >
                  <span>Visit RajToolBox.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-white px-5 py-2.5 text-sm font-bold text-[#4C1D95] hover:bg-[#EDE9FE] dark:border-[#3D2470] dark:bg-[#160B2F] dark:text-purple-200 dark:hover:bg-[#251348] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF7A18]" />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Focus & Interests */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
              Focus Areas
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17113A] dark:text-white">
              Background &amp; Areas of Interest
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INTERESTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-5 shadow-sm space-y-2.5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EDE9FE] dark:bg-[#2D1859] text-[#5B21B6] dark:text-[#C4B5FD]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#17113A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Platform Summary */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-6 space-y-2.5">
            <Package className="w-6 h-6 text-[#FF7A18]" />
            <h3 className="font-display text-lg font-extrabold text-[#17113A] dark:text-white">
              Creator of {SITE_CONFIG.name}
            </h3>
            <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
              Dedicated to practical shipping cost, freight, volumetric weight, CBM, container,
              customs, and logistics calculators that execute directly inside your browser.
            </p>
            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B21B6] dark:text-[#FDBA74] pt-1"
            >
              <span>Browse Shipping Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-6 space-y-2.5">
            <Cpu className="w-6 h-6 text-[#5B21B6] dark:text-[#A78BFA]" />
            <h3 className="font-display text-lg font-extrabold text-[#17113A] dark:text-white">
              {RAJTOOLBOX_NETWORK.length}-Site Tool Ecosystem
            </h3>
            <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
              {SITE_CONFIG.parentNetwork} brings together specialized utility websites covering
              development, career, education, business, energy, finance, travel, and logistics.
            </p>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B21B6] dark:text-[#FDBA74] pt-1"
            >
              <span>Open Parent Network Hub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] p-6 space-y-2.5">
            <BookOpen className="w-6 h-6 text-[#EA580C]" />
            <h3 className="font-display text-lg font-extrabold text-[#17113A] dark:text-white">
              Clear &amp; Honest Guides
            </h3>
            <p className="text-sm text-[#64748B] dark:text-purple-200/75 leading-relaxed">
              Educational resources explain shipping concepts clearly without claiming official
              carrier partnerships, government affiliations, or guaranteed delivery outcomes.
            </p>
            <Link
              to="/guides/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B21B6] dark:text-[#FDBA74] pt-1"
            >
              <span>Read Shipping Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Full RajToolBox Network Grid */}
        <NetworkGrid
          heading="Platforms in the RajToolBox Network"
          subtitle="All 26 specialized platforms organized under RajToolBox Network, founded by Raj Singh Sengar."
        />
      </div>
    </>
  );
};
