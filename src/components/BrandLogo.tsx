import React, { useId } from 'react';

interface BrandLogoProps {
  compact?: boolean;
  inverted?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  inverted = false,
  showSubtitle = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const boxTopId = `rsbBoxTop-${uid}`;
  const boxLeftId = `rsbBoxLeft-${uid}`;
  const boxRightId = `rsbBoxRight-${uid}`;
  const tapeId = `rsbTape-${uid}`;
  const speedId = `rsbSpeed-${uid}`;

  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap ${
        compact ? 'gap-1.5' : 'gap-1.5 min-[375px]:gap-2 sm:gap-2.5'
      } ${className}`}
    >
      {/* 3D Isometric Purple-Orange-Gold Shipping Parcel */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 drop-shadow-[0_4px_10px_rgba(91,33,182,0.3)] ${
          compact
            ? 'h-7 w-7'
            : 'h-6 w-6 min-[360px]:h-7 min-[360px]:w-7 sm:h-10 sm:w-10'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={boxTopId} x1="8" y1="6" x2="40" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="52%" stopColor="#FF9E3D" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
          <linearGradient id={boxLeftId} x1="6" y1="16" x2="24" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7A18" />
            <stop offset="65%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <linearGradient id={boxRightId} x1="24" y1="16" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="60%" stopColor="#5B21B6" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id={tapeId} x1="15" y1="8" x2="33" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id={speedId} x1="10" y1="26" x2="20" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Shadow */}
        <ellipse cx="24" cy="43" rx="15" ry="3.2" fill="#3B0764" fillOpacity="0.22" />

        {/* Left Face (Warm Bright Orange) */}
        <path
          d="M6 15.8L24 25.5V43L7.2 33.7C6.45 33.28 6 32.5 6 31.65V15.8Z"
          fill={`url(#${boxLeftId})`}
        />
        {/* Right Face (Royal Purple) */}
        <path
          d="M42 15.8L24 25.5V43L40.8 33.7C41.55 33.28 42 32.5 42 31.65V15.8Z"
          fill={`url(#${boxRightId})`}
        />
        {/* Top Face (Gold to Orange) */}
        <path
          d="M24 6L42 15.8L24 25.5L6 15.8L24 6Z"
          fill={`url(#${boxTopId})`}
        />
        {/* Packing Tape Across Top & Down Side */}
        <path
          d="M19.8 8.3L27.9 12.7L24 14.8L15.9 10.4L19.8 8.3Z"
          fill={`url(#${tapeId})`}
        />
        <path
          d="M14.2 11.4L32.2 21.1L35.4 19.35L17.4 9.65L14.2 11.4Z"
          fill="#7C3AED"
          fillOpacity="0.9"
        />
        <path
          d="M32.2 21.1L35.4 19.35V26.2L32.2 28V21.1Z"
          fill="#FDE047"
          fillOpacity="0.95"
        />

        {/* Crisp Specular Ridge */}
        <path
          d="M6.8 16L24 25.4L41.2 16"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M24 25.5V42.4"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1.1"
        />

        {/* Forward Express Arrow Badge on Right Purple Face */}
        <path
          d="M28.5 31.2L36.2 27M36.2 27L33.8 25.8M36.2 27L35.4 29.8"
          stroke="#FF8A2B"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Two Parcel Label Lines on Left Orange Face */}
        <path
          d="M10.5 23.2L17.5 27M10.5 27.6L15 30.1"
          stroke={`url(#${speedId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
      </svg>

      {/* Wordmark (single responsive instance, never clipped on 320px+) */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight leading-none ${
            compact
              ? 'text-[16px]'
              : 'text-[13.5px] min-[360px]:text-[15.5px] min-[390px]:text-[17px] sm:text-[21px] md:text-[23px]'
          }`}
        >
          <span className={inverted ? 'text-white' : 'text-[#3B0764] dark:text-white'}>
            RajShipping
          </span>
          <span className={inverted ? 'text-[#FDBA74]' : 'text-[#FF7A18]'}>
            Box
          </span>
        </span>
        {showSubtitle && (
          <span
            className={`hidden sm:block mt-0.5 text-[8.5px] md:text-[9.5px] font-bold uppercase tracking-[0.13em] leading-none ${
              inverted ? 'text-purple-200/90' : 'text-[#4C1D95]/80 dark:text-purple-200/80'
            }`}
          >
            Shipping &amp; Logistics Tools Platform
          </span>
        )}
      </span>
    </span>
  );
};
