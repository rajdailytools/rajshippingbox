import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const iconBoxClass = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-10 h-10 rounded-xl';
  const textClass = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconBoxClass} bg-[#102A43] dark:bg-[#0F766E] flex items-center justify-center shadow-sm relative overflow-hidden shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
        >
          {/* Stylized shipping box / cargo container icon matching RajToolBox icon proportion */}
          <path
            d="M18 5L30 11.2V24.8L18 31L6 24.8V11.2L18 5Z"
            fill="#FFFFFF"
            fillOpacity="0.14"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5L18 17.5L29.5 11.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M18 17.5V30.5" stroke="#FFFFFF" strokeWidth="2.1" />
          <path
            d="M12.2 8.2L23.8 14.3"
            stroke="#F59E0B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-display font-extrabold tracking-tight ${textClass} leading-none`}>
        <span className="text-[#102A43] dark:text-white">Raj</span>
        <span className="text-[#0F766E] dark:text-[#2DD4BF]">Shipping</span>
        <span className="text-[#F59E0B]">Box</span>
      </span>
    </span>
  );
};
