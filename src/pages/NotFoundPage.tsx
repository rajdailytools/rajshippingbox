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
        <div className="bg-white dark:bg-[#1A0E33] rounded-2xl border border-[#E9DDFB] dark:border-[#331D5E] p-8 sm:p-12 shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#5B21B6]/10 dark:bg-[#7C3AED]/20 text-[#5B21B6] dark:text-[#C4B5FD] flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" />
          </div>
          <p className="font-mono text-sm font-bold text-[#F97316]">404 · ROUTE NOT FOUND</p>
          <h1 className="font-display text-3xl font-extrabold text-[#17113A] dark:text-white">
            This Shipping Route Does Not Exist
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8]">
            The tool or country URL you requested may have moved or been mistyped. Return to the
            homepage or browse our {PUBLISHED_TOOLS.length} free shipping and logistics tools.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B21B6] hover:bg-[#3B0764] text-white font-display font-semibold text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/shipping-tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E9DDFB] dark:border-[#331D5E] bg-[#FAF8FF] dark:bg-[#100722] text-[#17113A] dark:text-white font-display font-semibold text-sm transition-colors hover:border-[#7C3AED]"
            >
              <span>Browse {PUBLISHED_TOOLS.length} Shipping Tools</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
