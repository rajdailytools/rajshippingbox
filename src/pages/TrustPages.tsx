import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Mail,
  Send,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { PARENT_NETWORK } from '../data/network';
import { SITE_CONFIG } from '../data/siteConfig';
import { PUBLISHED_TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkGrid } from '../components/NetworkGrid';
import { SeoHead } from '../components/SeoHead';
import { CalcErrorBanner, INPUT_CLASS, LABEL_CLASS } from '../components/calculators/CalculatorShared';

/* -------------------------------------------------------------------------- */
/* ABOUT US PAGE                                                              */
/* -------------------------------------------------------------------------- */
export const AboutPage: React.FC = () => {
  const canonicalPath = '/about/';
  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About RajShippingBox – Shipping & Logistics Tools Platform',
      url: `${SITE_CONFIG.domain}${canonicalPath}`,
      description:
        'Learn about RajShippingBox, part of RajToolBox Network founded by Raj Singh Sengar. Free browser-based shipping calculators, logistics planning tools, and educational guides.',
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
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.domain}${canonicalPath}` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title="About RajShippingBox – Shipping & Logistics Tools Platform | RajToolBox Network"
        description="Learn about RajShippingBox, part of the RajToolBox Network founded by Raj Singh Sengar. Transparent, browser-based shipping calculators and practical logistics guides."
        path={canonicalPath}
        jsonLd={jsonLd}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

        <article className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-[0_12px_32px_-16px_rgba(91,33,182,0.18)] space-y-7">
          <header className="border-b border-[#E9DDFB] dark:border-[#331D5E] pb-6 space-y-2.5">
            <p className="text-xs font-extrabold tracking-wider uppercase text-[#5B21B6] dark:text-[#A78BFA]">
              {SITE_CONFIG.parentNetwork}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
              About {SITE_CONFIG.name}
            </h1>
            <p className="text-base text-[#64748B] dark:text-purple-100/80 max-w-3xl">
              {SITE_CONFIG.tagline} — An international shipping, courier, freight, and logistics
              tools platform designed to make everyday calculations clear and accessible.
            </p>
          </header>

          <div className="space-y-4 text-[15.5px] leading-relaxed text-[#17113A] dark:text-purple-100/90 max-w-4xl">
            <p>
              <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}/) is part of the{' '}
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5B21B6] dark:text-[#FDBA74] underline decoration-[#DDD6FE]"
              >
                {SITE_CONFIG.parentNetwork}
              </a>
              , founded by{' '}
              <Link
                to="/about-founder/"
                className="font-semibold text-[#5B21B6] dark:text-[#FDBA74] underline decoration-[#DDD6FE]"
              >
                {SITE_CONFIG.founder}
              </Link>{' '}
              ({SITE_CONFIG.founderQualification}). Our mission is to help individuals, online
              sellers, small businesses, and logistics planners estimate shipping costs, understand
              parcel dimensions, plan freight loads, and organize everyday shipping workflows using
              straightforward online tools.
            </p>

            <h2 className="font-display text-2xl font-extrabold text-[#17113A] dark:text-white pt-3">
              What {SITE_CONFIG.name} Offers
            </h2>
            <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
              <li>
                <strong>{PUBLISHED_TOOLS.length} Free Browser-Based Calculators &amp; Tools:</strong>{' '}
                Covering domestic, international, and express shipping costs, volumetric and
                chargeable weight, CBM, sea/air/road freight, container loading, pallet capacity,
                customs duties, landed cost, currency conversion, Incoterms reference, labels, and
                checklists across 15 categories.
              </li>
              <li>
                <strong>Parcel, Freight &amp; International Planning:</strong> Individual calculators
                support origin, destination, currency, weight, dimension, and divisor inputs so you
                can model shipments around your actual carrier quote.
              </li>
              <li>
                <strong>{ARTICLES.length} Educational Guides:</strong> Visit our{' '}
                <Link
                  to="/guides/"
                  className="font-semibold text-[#5B21B6] dark:text-[#FDBA74] underline"
                >
                  Shipping &amp; Logistics Guides
                </Link>{' '}
                section for clear explanations of volumetric weight, containers, customs duties,
                shipping documents, packing practices, and e-commerce fulfillment.
              </li>
            </ul>

            <h2 className="font-display text-2xl font-extrabold text-[#17113A] dark:text-white pt-3">
              Transparency &amp; Independent Estimates
            </h2>
            <p>
              All calculations run directly in your browser without requiring an account. We do not
              claim partnerships with shipping carriers or customs authorities, and we do not
              guarantee live tariffs, exchange rates, duty rulings, or delivery transit times.
              Actual costs and policies depend on your chosen carrier, destination rules, and
              contract terms—always verify final quotes and paperwork with your carrier or customs
              broker.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] p-5">
              <p className="text-xs font-semibold text-[#64748B] dark:text-purple-200/75">Platform</p>
              <p className="font-display font-extrabold text-lg text-[#17113A] dark:text-white mt-0.5">
                {SITE_CONFIG.name}
              </p>
              <p className="text-xs text-[#64748B] dark:text-purple-200/70 mt-1">
                {PUBLISHED_TOOLS.length} tools · {ARTICLES.length} guides
              </p>
            </div>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] hover:border-[#7C3AED] p-5 transition-colors"
            >
              <p className="text-xs font-semibold text-[#64748B] dark:text-purple-200/75">Parent Network</p>
              <p className="font-display font-extrabold text-lg text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] mt-0.5 inline-flex items-center gap-1">
                <span>{SITE_CONFIG.parentNetwork}</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7A18]" />
              </p>
              <p className="text-xs text-[#64748B] dark:text-purple-200/70 mt-1">rajtoolbox.com</p>
            </a>
            <Link
              to="/about-founder/"
              className="group rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] hover:border-[#7C3AED] p-5 transition-colors"
            >
              <p className="text-xs font-semibold text-[#64748B] dark:text-purple-200/75">Founder</p>
              <p className="font-display font-extrabold text-lg text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] mt-0.5 inline-flex items-center gap-1.5">
                <span>{SITE_CONFIG.founder}</span>
                <ArrowRight className="w-4 h-4 text-[#FF7A18]" />
              </p>
              <p className="text-xs text-[#64748B] dark:text-purple-200/70 mt-1">
                {SITE_CONFIG.founderQualification} · View profile
              </p>
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/about-founder/"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-md hover:scale-[1.02] transition-transform"
              style={{ background: 'linear-gradient(135deg, #5B21B6 0%, #3B0764 100%)' }}
            >
              <UserRound className="w-4 h-4 text-[#FDBA74]" />
              <span>Meet the Founder</span>
            </Link>
            <Link
              to="/guides/"
              className="inline-flex items-center gap-2 rounded-full border border-[#E9DDFB] dark:border-[#331D5E] bg-[#FAF8FF] dark:bg-[#120826] px-5 py-2.5 text-sm font-bold text-[#17113A] dark:text-white hover:border-[#7C3AED] transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#FF7A18]" />
              <span>Explore Guides</span>
            </Link>
          </div>
        </article>

        <NetworkGrid />
      </div>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* CONTACT US PAGE                                                            */
/* -------------------------------------------------------------------------- */
export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feedback / Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyMailto, setReadyMailto] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete your full name, email address, subject, and message.');
      setReadyMailto(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setReadyMailto(false);
      return;
    }
    setError(null);
    setReadyMailto(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const composedBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    subject.trim() || 'RajShippingBox Inquiry',
  )}&body=${encodeURIComponent(composedBody)}`;

  return (
    <>
      <SeoHead
        title="Contact Us – RajShippingBox | RajToolBox Network"
        description={`Contact RajShippingBox at ${SITE_CONFIG.email} for tool feedback, formula questions, or suggestions.`}
        path="/contact/"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <div className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-sm space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
              Get in Touch
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
              Contact {SITE_CONFIG.name}
            </h1>
            <p className="text-base text-[#64748B] dark:text-purple-100/80">
              Have a suggestion for a shipping calculator, spotted a formula issue, or want to reach
              the {SITE_CONFIG.parentNetwork} team?
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#FAF8FF] dark:bg-[#120826] border border-[#E9DDFB] dark:border-[#331D5E] p-5 space-y-4 text-sm">
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-[#A78BFA]">
                    Official Email
                  </p>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#FF7A18] shrink-0" />
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-bold text-[#17113A] dark:text-white hover:text-[#5B21B6] dark:hover:text-[#FDBA74] underline break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#1A0E33] px-3 py-1.5 text-xs font-bold text-[#5B21B6] dark:text-[#C4B5FD] hover:border-[#FF7A18] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5 text-[#64748B] dark:text-purple-200/80 pt-3 border-t border-[#E9DDFB] dark:border-[#331D5E]">
                  <ShieldCheck className="w-4 h-4 text-[#5B21B6] dark:text-[#A78BFA] shrink-0" />
                  <span>
                    Founder:{' '}
                    <Link
                      to="/about-founder/"
                      className="font-semibold text-[#17113A] dark:text-white hover:underline"
                    >
                      {SITE_CONFIG.founder}
                    </Link>
                  </span>
                </div>

                <p className="text-xs text-[#64748B] dark:text-purple-200/75 pt-3 border-t border-[#E9DDFB] dark:border-[#331D5E] leading-relaxed">
                  Please note: {SITE_CONFIG.name} is an online shipping tools and guides platform—not
                  a courier or customs agency. For active parcel tracking or delivery issues,
                  contact your shipping carrier directly.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              {readyMailto && (
                <div className="rounded-2xl bg-[#FFF7ED] dark:bg-[#2F1A0E] border border-[#FDBA74] dark:border-[#9A3412] p-5 space-y-3">
                  <div className="flex items-start gap-2.5 text-[#9A3412] dark:text-[#FDBA74] font-display font-bold text-base">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>Direct server email sending is not configured</span>
                  </div>
                  <p className="text-sm text-[#17113A] dark:text-orange-100/90 leading-relaxed">
                    Your message has <strong>not</strong> been sent over a backend server because
                    this site runs as a static browser application without an email API. Use the
                    button below to open your email app with everything pre-filled for{' '}
                    <strong>{SITE_CONFIG.email}</strong>.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-md hover:scale-[1.02] transition-transform"
                      style={{ background: 'linear-gradient(135deg, #FFA23E 0%, #EA580C 100%)' }}
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReadyMailto(false)}
                      className="rounded-full border border-[#DDD6FE] bg-white dark:bg-[#1A0E33] px-4 py-2 text-xs font-bold text-[#5B21B6] dark:text-[#C4B5FD] cursor-pointer"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className={LABEL_CLASS}>
                      Full Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={LABEL_CLASS}>
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ct-sub" className={LABEL_CLASS}>
                    Subject *
                  </label>
                  <input
                    id="ct-sub"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="ct-msg" className={LABEL_CLASS}>
                    Message *
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your feedback, calculator request, or question..."
                    className={INPUT_CLASS}
                  />
                </div>
                <CalcErrorBanner message={error} />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-display font-bold text-sm cursor-pointer shadow-md hover:opacity-95"
                    style={{ background: 'linear-gradient(135deg, #5B21B6 0%, #3B0764 100%)' }}
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare Email Message</span>
                  </button>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-xs font-bold text-[#5B21B6] dark:text-[#C4B5FD] hover:underline"
                  >
                    Or email {SITE_CONFIG.email} directly
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* PRIVACY POLICY PAGE                                                        */
/* -------------------------------------------------------------------------- */
export const PrivacyPolicyPage: React.FC = () => (
  <>
    <SeoHead
      title="Privacy Policy – RajShippingBox"
      description="Privacy Policy for RajShippingBox (RajToolBox Network). Learn how all shipping calculations and local browser storage operate privately."
      path="/privacy-policy"
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
      <article className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#17113A] dark:text-purple-100/90">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
          Privacy Policy
        </h1>
        <p>
          At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}/), part of the{' '}
          <strong>{SITE_CONFIG.parentNetwork}</strong> founded by{' '}
          <strong>{SITE_CONFIG.founder}</strong>, protecting user privacy is a foundational design
          principle.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          1. In-Browser Processing
        </h2>
        <p>
          All {PUBLISHED_TOOLS.length} shipping, freight, volumetric weight, CBM, customs, pallet,
          warehouse, and packaging tools execute locally inside your web browser. Shipment
          dimensions, declared values, and printable shipping label addresses are never transmitted
          to or stored on our servers.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          2. Local Browser Storage (localStorage)
        </h2>
        <p>
          To enhance usability, {SITE_CONFIG.name} uses your browser’s localStorage solely to
          remember your Light/Dark mode preference, bookmarked tools, and any tracking numbers you
          voluntarily enter into the Tracking Number Organizer. You can clear this data at any time
          via your browser settings.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          3. Contact
        </h2>
        <p>
          If you contact us via email at{' '}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="underline font-semibold text-[#5B21B6] dark:text-[#FDBA74]"
          >
            {SITE_CONFIG.email}
          </a>
          , we use your email address solely to respond to your inquiry and never sell or rent
          personal contact information.
        </p>
      </article>
    </div>
  </>
);

/* -------------------------------------------------------------------------- */
/* TERMS AND CONDITIONS PAGE                                                  */
/* -------------------------------------------------------------------------- */
export const TermsPage: React.FC = () => (
  <>
    <SeoHead
      title="Terms and Conditions – RajShippingBox"
      description="Terms and Conditions governing the use of RajShippingBox shipping and logistics tools."
      path="/terms-and-conditions"
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />
      <article className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#17113A] dark:text-purple-100/90">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
          Terms and Conditions
        </h1>
        <p>
          By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}/), founded
          by <strong>{SITE_CONFIG.founder}</strong> under the{' '}
          <strong>{SITE_CONFIG.parentNetwork}</strong>, you agree to these Terms and Conditions.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          1. Informational Estimation Tools &amp; Guides
        </h2>
        <p>
          All calculators, converters, planners, checklists, and educational guides are provided on an
          "as is" basis strictly for preliminary estimation, learning, and operational planning
          purposes. {SITE_CONFIG.name} does not operate as a carrier, freight forwarder, customs
          broker, or legal advisor.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          2. User Verification Responsibility
        </h2>
        <p>
          Users are solely responsible for verifying final freight quotes, HS tariff classifications,
          customs duties, exchange rates, hazardous goods restrictions, pallet/container weight
          limits, and delivery deadlines directly with qualified logistics providers and customs
          authorities before shipping.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          3. Limitation of Liability
        </h2>
        <p>
          Neither {SITE_CONFIG.name}, {SITE_CONFIG.parentNetwork}, nor {SITE_CONFIG.founder} shall
          be liable for any financial loss, customs penalty, shipment delay, or commercial damage
          arising from reliance on tool outputs.
        </p>
      </article>
    </div>
  </>
);

/* -------------------------------------------------------------------------- */
/* DISCLAIMER PAGE                                                            */
/* -------------------------------------------------------------------------- */
export const DisclaimerPage: React.FC = () => (
  <>
    <SeoHead
      title="Disclaimer – Shipping Estimates & Accuracy | RajShippingBox"
      description="Important disclaimer explaining that shipping costs, customs duties, exchange rates, container/pallet counts, and transit dates on RajShippingBox are estimates only."
      path="/disclaimer"
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />
      <article className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#17113A] dark:text-purple-100/90">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#17113A] dark:text-white">
          Shipping &amp; Logistics Disclaimer
        </h1>
        <p>
          <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.parentNetwork}, founded by{' '}
          <strong>{SITE_CONFIG.founder}</strong>) is an independent platform providing online
          calculators, planning utilities, and educational guides to estimate shipping parameters
          transparently.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          Estimates Only — Not Binding Quotes
        </h2>
        <p>
          All results generated across our {PUBLISHED_TOOLS.length} tools are mathematical{' '}
          <strong>estimates</strong> derived from your user-entered figures. Actual prices, taxes,
          customs charges, fuel costs, container and pallet loading capacities, route distances, and
          delivery times depend on the relevant carrier, route, product classification, destination
          regulations, and contract terms.
        </p>
        <h2 className="font-display text-xl font-bold text-[#17113A] dark:text-white pt-2">
          No Carrier Partnerships or Live API Data
        </h2>
        <p>
          {SITE_CONFIG.name} does not fabricate live courier tariffs, real-time FX exchange rates,
          live parcel tracking updates, or official customs authority assessments, and does not
          represent any shipping company or government authority. Always confirm final paperwork and
          charges with your licensed carrier or customs broker.
        </p>
        <p className="pt-2">
          Questions? Visit our{' '}
          <Link to="/contact/" className="underline font-semibold text-[#5B21B6] dark:text-[#FDBA74]">
            Contact
          </Link>{' '}
          page or email{' '}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="underline font-semibold text-[#5B21B6] dark:text-[#FDBA74]"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </article>
    </div>
  </>
);
