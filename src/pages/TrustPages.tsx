import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { PUBLISHED_TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { CalcErrorBanner, INPUT_CLASS, LABEL_CLASS } from '../components/calculators/CalculatorShared';

/* -------------------------------------------------------------------------- */
/* ABOUT US PAGE                                                              */
/* -------------------------------------------------------------------------- */
export const AboutPage: React.FC = () => (
  <>
    <SeoHead
      title="About Us – RajShippingBox | RajToolBox Network"
      description="Learn about RajShippingBox, part of the RajToolBox Network founded by Raj Singh Sengar. Free, accurate, client-side shipping and logistics tools."
      path="/about"
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
      <article className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-10 shadow-sm space-y-6">
        <header className="border-b border-[#DCE7F1] dark:border-[#1E3A52] pb-6">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] mb-2">
            {SITE_CONFIG.parentNetwork}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white mb-3">
            About {SITE_CONFIG.name}
          </h1>
          <p className="text-base text-[#64748B] dark:text-[#94A3B8]">
            {SITE_CONFIG.tagline} — Practical, transparent shipping and logistics tools built for global trade.
          </p>
        </header>

        <div className="space-y-4 text-[15.5px] leading-relaxed text-[#102A43] dark:text-[#CBD5E1]">
          <p>
            <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) is a dedicated{' '}
            <strong>tools-only</strong> international shipping and logistics platform operated as
            part of the <strong>{SITE_CONFIG.parentNetwork}</strong>, founded by{' '}
            <strong>{SITE_CONFIG.founder}</strong>.
          </p>
          <p>
            Our library provides <strong>{PUBLISHED_TOOLS.length} free browser-based tools</strong>{' '}
            covering domestic, international, and express shipping costs, volumetric and chargeable
            weight, CBM, container and pallet loading, fuel and cost-per-km planning, customs duty,
            landed cost, currency conversion, Incoterms reference, shipping labels, checklists, and
            order fulfillment economics—localized across 10 major countries.
          </p>
          <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
            Built Around Transparency &amp; Local Privacy
          </h2>
          <p>
            Every calculator runs directly inside your browser. We never fabricate live courier
            rates, customs rulings, exchange rates, or guaranteed delivery dates. Detailed
            tutorials and long-form educational guides are maintained separately on{' '}
            <strong>RajShippingBox.info</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] p-4">
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Website</p>
            <p className="font-display font-bold text-[#102A43] dark:text-white mt-0.5">
              {SITE_CONFIG.name}
            </p>
          </div>
          <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] p-4">
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Parent Network</p>
            <p className="font-display font-bold text-[#102A43] dark:text-white mt-0.5">
              {SITE_CONFIG.parentNetwork}
            </p>
          </div>
          <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] p-4">
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Owner / Founder</p>
            <p className="font-display font-bold text-[#102A43] dark:text-white mt-0.5">
              {SITE_CONFIG.founder}
            </p>
          </div>
        </div>
      </article>
    </div>
  </>
);

/* -------------------------------------------------------------------------- */
/* CONTACT US PAGE                                                            */
/* -------------------------------------------------------------------------- */
export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feedback / Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us – RajShippingBox | RajToolBox Network"
        description="Contact RajShippingBox and founder Raj Singh Sengar for tool feedback, bug reports, or logistics calculator suggestions."
        path="/contact"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
        <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-10 shadow-sm space-y-6">
          <header>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white mb-2">
              Contact Us
            </h1>
            <p className="text-base text-[#64748B] dark:text-[#94A3B8]">
              Have a suggestion for a new shipping calculator, found a formula issue, or want to
              reach the {SITE_CONFIG.parentNetwork} team?
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <div className="rounded-xl bg-[#F1F7FC] dark:bg-[#0B1726] border border-[#DCE7F1] dark:border-[#1E3A52] p-5 space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-semibold text-[#102A43] dark:text-white hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#64748B] dark:text-[#94A3B8]">
                  <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                  <span>Owner / Founder: {SITE_CONFIG.founder}</span>
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] pt-2 border-t border-[#DCE7F1] dark:border-[#1E3A52]">
                  Please note: {SITE_CONFIG.name} is an online shipping tools platform—not a
                  courier or customs agency. For parcel delivery inquiries, contact your shipping
                  carrier directly.
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              {submitted ? (
                <div className="rounded-xl bg-[#16A34A]/10 border border-[#16A34A]/30 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#16A34A] dark:text-[#4ADE80] font-display font-bold text-lg">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Message Prepared Successfully</span>
                  </div>
                  <p className="text-sm text-[#102A43] dark:text-slate-200 leading-relaxed">
                    Thank you, <strong>{name}</strong>. Because {SITE_CONFIG.name} runs as a
                    privacy-first browser web app without storing contact forms on third-party
                    servers, you can also send your message directly via email to{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}
                      className="underline font-semibold text-[#075985] dark:text-[#38BDF8]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#075985] text-white text-xs font-semibold cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-name" className={LABEL_CLASS}>Your Name *</label>
                      <input id="ct-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
                    </div>
                    <div>
                      <label htmlFor="ct-email" className={LABEL_CLASS}>Email Address *</label>
                      <input id="ct-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLASS} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ct-sub" className={LABEL_CLASS}>Subject</label>
                    <input id="ct-sub" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className={INPUT_CLASS} />
                  </div>
                  <div>
                    <label htmlFor="ct-msg" className={LABEL_CLASS}>Message *</label>
                    <textarea id="ct-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={INPUT_CLASS} />
                  </div>
                  <CalcErrorBanner message={error} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#075985] hover:bg-[#0C4A6E] text-white font-display font-semibold text-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Message</span>
                  </button>
                </form>
              )}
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
      <article className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#102A43] dark:text-[#CBD5E1]">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white">
          Privacy Policy
        </h1>
        <p>
          At <strong>{SITE_CONFIG.name}</strong> (part of the{' '}
          <strong>{SITE_CONFIG.parentNetwork}</strong>, owned by{' '}
          <strong>{SITE_CONFIG.founder}</strong>), protecting user privacy is a foundational design
          principle.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          1. In-Browser Processing
        </h2>
        <p>
          All {PUBLISHED_TOOLS.length} shipping, freight, volumetric weight, CBM, customs, pallet,
          warehouse, and packaging tools execute locally inside your web browser. Shipment
          dimensions, declared values, and printable shipping label addresses are never transmitted
          to or stored on our servers.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          2. Local Browser Storage (localStorage)
        </h2>
        <p>
          To enhance usability, {SITE_CONFIG.name} uses your browser’s localStorage solely to
          remember your Light/Dark mode preference, optional selected country preference (when
          enabled by you), bookmarked tools, and any tracking numbers you voluntarily enter into the
          Tracking Number Organizer. You can clear this data at any time via your browser settings.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          3. Contact
        </h2>
        <p>
          If you contact us via email at{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[#075985] dark:text-[#38BDF8]">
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
      <article className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#102A43] dark:text-[#CBD5E1]">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white">
          Terms and Conditions
        </h1>
        <p>
          By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), owned by{' '}
          <strong>{SITE_CONFIG.founder}</strong> under the{' '}
          <strong>{SITE_CONFIG.parentNetwork}</strong>, you agree to these Terms and Conditions.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          1. Informational Estimation Tools Only
        </h2>
        <p>
          All calculators, converters, planners, checklists, and helpers are provided on an "as is"
          basis strictly for preliminary estimation and operational planning purposes.{' '}
          {SITE_CONFIG.name} does not operate as a carrier, freight forwarder, customs broker, or
          legal advisor.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          2. User Verification Responsibility
        </h2>
        <p>
          Users are solely responsible for verifying final freight quotes, HS tariff classifications,
          customs duties, exchange rates, hazardous goods restrictions, pallet/container weight
          limits, and delivery deadlines directly with qualified logistics providers and customs
          authorities before shipping.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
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
      <article className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-10 shadow-sm space-y-5 text-[15px] leading-relaxed text-[#102A43] dark:text-[#CBD5E1]">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-white">
          Shipping &amp; Logistics Disclaimer
        </h1>
        <p>
          <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.parentNetwork}, founded by{' '}
          <strong>{SITE_CONFIG.founder}</strong>) is a tools-only platform providing online
          calculators and planning utilities to estimate shipping parameters transparently.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          Estimates Only — Not Binding Quotes
        </h2>
        <p>
          All results generated across our {PUBLISHED_TOOLS.length} tools are mathematical{' '}
          <strong>estimates</strong> derived from your user-entered figures. Actual prices, taxes,
          customs charges, fuel costs, container and pallet loading capacities, route distances, and
          delivery times depend on the relevant carrier, route, product classification, destination
          regulations, and contract terms.
        </p>
        <h2 className="font-display text-xl font-bold text-[#102A43] dark:text-white pt-2">
          No Live Carrier Data Without API Integration
        </h2>
        <p>
          {SITE_CONFIG.name} does not fabricate live courier tariffs, real-time FX exchange rates,
          live parcel tracking updates, or official customs authority assessments. Always confirm
          final paperwork and charges with your licensed carrier or customs broker.
        </p>
        <p className="pt-2">
          Questions? Visit our{' '}
          <Link to="/contact" className="underline text-[#075985] dark:text-[#38BDF8]">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </article>
    </div>
  </>
);
