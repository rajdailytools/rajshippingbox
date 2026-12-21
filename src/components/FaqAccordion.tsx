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
    <section className="bg-white dark:bg-[#1A0E33] rounded-3xl border border-[#E9DDFB] dark:border-[#331D5E] p-6 sm:p-8 shadow-[0_8px_24px_-12px_rgba(91,33,182,0.14)]">
      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#17113A] dark:text-white mb-5">
        {heading}
      </h2>
      <div className="divide-y divide-[#EDE9FE] dark:divide-[#2E1958]">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left py-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg cursor-pointer"
              >
                <span className="font-display font-bold text-base sm:text-[17px] text-[#17113A] dark:text-white group-hover:text-[#5B21B6] dark:group-hover:text-[#FDBA74] transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#64748B] dark:text-purple-200/70 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#FF7A18]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="pt-2.5 pr-8 text-[15px] leading-relaxed text-[#64748B] dark:text-purple-100/80">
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
