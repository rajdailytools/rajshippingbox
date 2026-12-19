import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ToolFaq } from '../data/tools';

interface FaqAccordionProps {
  faqs: ToolFaq[];
  heading?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  faqs,
  heading = 'Frequently Asked Questions',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <section className="bg-white dark:bg-[#0F2133] rounded-2xl border border-[#DCE7F1] dark:border-[#1E3A52] p-6 sm:p-8 shadow-sm">
      <h2 className="font-display text-2xl font-bold text-[#102A43] dark:text-white mb-5">
        {heading}
      </h2>
      <div className="divide-y divide-[#DCE7F1] dark:divide-[#1E3A52]">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left py-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg cursor-pointer"
              >
                <span className="font-display font-semibold text-base sm:text-lg text-[#102A43] dark:text-white group-hover:text-[#075985] dark:group-hover:text-[#38BDF8] transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#64748B] dark:text-[#94A3B8] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#075985] dark:text-[#38BDF8]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="pt-2.5 pr-8 text-[15px] leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
