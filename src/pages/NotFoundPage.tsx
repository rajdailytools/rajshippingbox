import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../data/tools';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) – RajShippingBox"
        description={`The requested page could not be found on RajShippingBox. Explore our ${PUBLISHED_TOOLS.length} free shipping and logistics tools across 10 countries.`}
        path="/404"
        noIndex
      />
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-8 sm:p-12 shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#075985]/10 dark:bg-[#0284C7]/20 text-[#075985] dark:text-[#38BDF8] flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" />
          </div>
          <p className="font-mono text-sm font-bold text-[#F97316]">404 · ROUTE NOT FOUND</p>
          <h1 className="font-display text-3xl font-extrabold text-[#102A43] dark:text-white">
            This Shipping Route Does Not Exist
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            The tool or country URL you requested may have moved or been mistyped. Return to the
            homepage or browse our {PUBLISHED_TOOLS.length} free shipping and logistics tools.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#075985] hover:bg-[#0C4A6E] text-white font-display font-semibold text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-[#F1F7FC] dark:bg-[#0B1726] text-[#102A43] dark:text-white font-display font-semibold text-sm transition-colors hover:border-[#0284C7]"
            >
              <span>Browse {PUBLISHED_TOOLS.length} Shipping Tools</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
