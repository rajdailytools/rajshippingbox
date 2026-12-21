import React from 'react';
import {
  Anchor,
  ArrowLeftRight,
  BarChart3,
  BookmarkCheck,
  Box,
  Boxes,
  Calculator,
  Calendar,
  ClipboardCheck,
  Clock,
  Coins,
  Container,
  FileText,
  Fuel,
  GitCompare,
  Globe,
  Home,
  Landmark,
  Layers,
  MapPin,
  Package,
  PackageCheck,
  Plane,
  Printer,
  Receipt,
  Route,
  Ruler,
  Scale,
  Shield,
  Ship,
  TrendingUp,
  Truck,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { MainCategoryConfig, MainCategorySlug } from '../data/categories';
import type { ToolIconName } from '../data/tools';

const TOOL_ICON_MAP: Record<ToolIconName, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Calculator,
  Globe,
  Truck,
  Box,
  Scale,
  Ship,
  Container,
  Boxes,
  ArrowLeftRight,
  Calendar,
  Clock,
  MapPin,
  Landmark,
  Receipt,
  Package,
  Printer,
  BookmarkCheck,
  TrendingUp,
  Home,
  Zap,
  Shield,
  Ruler,
  Layers,
  Route,
  Fuel,
  Warehouse,
  BarChart3,
  Coins,
  FileText,
  ClipboardCheck,
  GitCompare,
  PackageCheck,
};

interface ToolOrbPalette {
  from: string;
  to: string;
  shadow: string;
}

const TOOL_ORB_PALETTES: ToolOrbPalette[] = [
  { from: '#8B5CF6', to: '#4C1D95', shadow: 'rgba(91,33,182,0.34)' },
  { from: '#FF9E3D', to: '#EA580C', shadow: 'rgba(234,88,12,0.34)' },
  { from: '#3B82F6', to: '#4338CA', shadow: 'rgba(67,56,202,0.32)' },
  { from: '#10B981', to: '#047857', shadow: 'rgba(4,120,87,0.30)' },
  { from: '#D946EF', to: '#6D28D9', shadow: 'rgba(109,40,217,0.32)' },
  { from: '#F59E0B', to: '#C2410C', shadow: 'rgba(234,88,12,0.32)' },
];

export function getPaletteForKey(key: string): ToolOrbPalette {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return TOOL_ORB_PALETTES[hash % TOOL_ORB_PALETTES.length];
}

/**
 * Rich custom SVG miniature 3D emblem for each of the 15 main categories
 */
export const CategoryArtworkSvg: React.FC<{ slug: MainCategorySlug; className?: string }> = ({
  slug,
  className = 'h-11 w-11',
}) => {
  switch (slug) {
    case 'shipping-cost-calculators':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          {/* Sea wave */}
          <path d="M6 48C14 43 22 52 32 48C42 44 50 52 58 48V56H6V48Z" fill="#38BDF8" fillOpacity="0.45" />
          {/* Hull */}
          <path d="M10 38L54 34L48 49H16L10 38Z" fill="#3B0764" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M10 38L54 34L52 40H12L10 38Z" fill="#FF7A18" />
          {/* Containers */}
          <rect x="16" y="26" width="11" height="10" rx="1.5" fill="#FDE047" />
          <rect x="28" y="24" width="11" height="12" rx="1.5" fill="#FF7A18" />
          <rect x="40" y="26" width="9" height="10" rx="1.5" fill="#38BDF8" />
          <rect x="22" y="18" width="10" height="8" rx="1.5" fill="#A78BFA" />
          {/* Bridge */}
          <rect x="36" y="14" width="10" height="12" rx="1.5" fill="#FFFFFF" />
          <rect x="38" y="17" width="6" height="3" rx="0.8" fill="#5B21B6" />
        </svg>
      );
    case 'freight-calculators':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          {/* Crane Cables */}
          <path d="M32 8L15 26M32 8L49 26" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="27" y="6" width="10" height="5" rx="2" fill="#3B0764" />
          {/* Hanging Container */}
          <rect x="10" y="25" width="44" height="25" rx="3" fill="#FDE047" stroke="#9A3412" strokeWidth="1.5" />
          <rect x="10" y="25" width="44" height="6" rx="2" fill="#FEF08A" />
          {[16, 22, 28, 34, 40, 46].map((x) => (
            <line key={x} x1={x} y1="31" x2={x} y2="47" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'import-export-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="19" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="9" ry="19" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M13 32H51M17 22H47M17 42H47" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M14 26C22 14 42 14 50 22" stroke="#FDE047" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M44 14L52 22L42 25" fill="#FDE047" />
          <path d="M50 38C42 50 22 50 14 42" stroke="#FF7A18" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M20 50L12 42L22 39" fill="#FF7A18" />
        </svg>
      );
    case 'cargo-container-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M10 24L32 13L54 24L32 35L10 24Z" fill="#FEF08A" />
          <path d="M10 24L32 35V53L10 42V24Z" fill="#FF7A18" />
          <path d="M54 24L32 35V53L54 42V24Z" fill="#C2410C" />
          <path d="M17 27.5V43M23 30.5V46M39 32V48M46 28.5V44.5" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'courier-parcel-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="20" width="28" height="22" rx="3" fill="#FF8A2B" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M36 27H49L56 35V42H36V27Z" fill="#FFFFFF" />
          <path d="M40 30H47.5L51.5 35H40V30Z" fill="#3B0764" />
          <circle cx="20" cy="45" r="5.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="46" cy="45" r="5.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M14 27H24M14 32H20" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'package-volumetric-weight-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M32 12L52 22V44L32 54L12 44V22L32 12Z" fill="#FDBA74" />
          <path d="M32 12L52 22L32 32L12 22L32 12Z" fill="#FEF08A" />
          <path d="M32 32L52 22V44L32 54V32Z" fill="#FF7A18" />
          <path d="M32 32L12 22V44L32 54V32Z" fill="#EA580C" />
          <path d="M12 22L32 12M52 22L52 44M12 48L32 58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
          <circle cx="44" cy="18" r="7" fill="#5B21B6" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M41 18H47M44 15V21" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'delivery-time-distance-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="34" r="19" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="4" />
          <path d="M26 10H38M32 10V15" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 23V34L40 39" stroke="#FF7A18" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="34" r="3" fill="#5B21B6" />
          <circle cx="49" cy="17" r="7" fill="#5B21B6" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="49" cy="16" r="2.2" fill="#FDE047" />
        </svg>
      );
    case 'international-shipping-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="30" cy="34" r="18" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="30" cy="34" rx="8" ry="18" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M12 34H48" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M22 21L52 13L46 21L50 28L38 23L29 29L32 22L22 21Z" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="20" cy="40" r="4" fill="#FF7A18" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case 'customs-duties-calculators':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M12 24L32 12L52 24H12Z" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="16" y="25" width="6" height="19" rx="1.5" fill="#FFFFFF" />
          <rect x="29" y="25" width="6" height="19" rx="1.5" fill="#FFFFFF" />
          <rect x="42" y="25" width="6" height="19" rx="1.5" fill="#FFFFFF" />
          <rect x="11" y="45" width="42" height="6" rx="2" fill="#FF7A18" />
        </svg>
      );
    case 'logistics-supply-chain-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M32 12L54 22L32 32L10 22L32 12Z" fill="#FEF08A" />
          <path d="M10 31L32 41L54 31" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 41L32 51L54 41" stroke="#FF8A2B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'warehouse-inventory-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M10 28L32 14L54 28V50H10V28Z" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 28L32 12L56 28" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20" y="34" width="24" height="16" rx="1.5" fill="#5B21B6" />
          <rect x="23" y="39" width="8" height="9" rx="1" fill="#FF8A2B" />
          <rect x="33" y="41" width="8" height="7" rx="1" fill="#FDE047" />
        </svg>
      );
    case 'port-sea-freight-tools':
      return <Anchor className={`${className} text-white drop-shadow`} strokeWidth={2.3} />;
    case 'air-freight-tools':
      return <Plane className={`${className} text-white drop-shadow`} strokeWidth={2.2} />;
    case 'trucking-road-transport-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="18" width="31" height="24" rx="3" fill="#FFFFFF" />
          <path d="M39 25H51L57 34V42H39V25Z" fill="#FF7A18" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M43 29H49.5L53 34H43V29Z" fill="#1E1B4B" />
          <circle cx="19" cy="45" r="5.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="48" cy="45" r="5.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 'business-shipping-profit-tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="12" y="36" width="9" height="15" rx="2" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="27" y="27" width="9" height="24" rx="2" fill="#FDE047" />
          <rect x="42" y="17" width="9" height="34" rx="2" fill="#FF8A2B" />
          <path d="M12 28L28 20L46 11" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M40 10L48 10L46 18" fill="#FFFFFF" />
        </svg>
      );
    default:
      return <Package className={`${className} text-white`} />;
  }
};

interface CategoryOrb3DProps {
  category: MainCategoryConfig;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  countLabel?: string;
}

export const CategoryOrb3D: React.FC<CategoryOrb3DProps> = ({
  category,
  size = 'lg',
  active = false,
  countLabel,
}) => {
  const sizeClass = {
    sm: 'h-12 w-12',
    md: 'h-16 w-16',
    lg: 'h-[112px] w-[112px] sm:h-[124px] sm:w-[124px]',
    xl: 'h-[132px] w-[132px] sm:h-[144px] sm:w-[144px]',
  }[size];

  const artSize = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-14 w-14',
    xl: 'h-16 w-16',
  }[size];

  return (
    <div
      className={`rsb-orb-3d relative mx-auto flex flex-col items-center justify-center rounded-full border-2 border-white/85 transition-all duration-300 dark:border-white/25 ${sizeClass} ${
        active ? 'scale-105 ring-4 ring-[#FF7A18]/45' : 'group-hover:scale-105'
      }`}
      style={{
        background: `radial-gradient(circle at 30% 24%, ${category.gradientFrom} 0%, ${category.gradientTo} 88%)`,
        boxShadow: active
          ? `0 18px 34px -8px ${category.ringColor}, 0 0 0 3px #FFFFFF, inset 0 4px 12px rgba(255,255,255,0.45), inset 0 -10px 18px rgba(0,0,0,0.28)`
          : `0 12px 24px -8px ${category.ringColor}, inset 0 3px 10px rgba(255,255,255,0.38), inset 0 -8px 16px rgba(0,0,0,0.22)`,
      }}
    >
      {/* Top glossy reflection */}
      <span
        className="pointer-events-none absolute top-[6%] left-[18%] h-[28%] w-[64%] rounded-full bg-white/30 blur-[1px]"
        aria-hidden="true"
      />
      <div className={`relative z-10 flex items-center justify-center ${countLabel ? '-mt-2' : ''}`}>
        <CategoryArtworkSvg slug={category.slug} className={artSize} />
      </div>
      {countLabel && (size === 'lg' || size === 'xl') && (
        <span
          className="relative z-10 mt-1 rounded-full border border-white/60 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-sm"
          style={{ backgroundColor: category.badgeColor }}
        >
          {countLabel}
        </span>
      )}
    </div>
  );
};

interface ToolOrb3DProps {
  icon: ToolIconName;
  seedKey: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const ToolOrb3D: React.FC<ToolOrb3DProps> = ({
  icon,
  seedKey,
  size = 'md',
  className = '',
}) => {
  const Icon = TOOL_ICON_MAP[icon] ?? Calculator;
  const palette = getPaletteForKey(seedKey);

  const dims = {
    xs: 'h-9 w-9',
    sm: 'h-11 w-11',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  }[size];

  const iconDims = {
    xs: 'h-4 w-4',
    sm: 'h-5 w-5',
    md: 'h-5 w-5',
    lg: 'h-7 w-7',
  }[size];

  return (
    <span
      className={`rsb-orb-3d relative inline-flex shrink-0 items-center justify-center rounded-full border border-white/75 text-white dark:border-white/25 ${dims} ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 22%, ${palette.from} 0%, ${palette.to} 90%)`,
        boxShadow: `0 8px 18px -5px ${palette.shadow}, inset 0 2px 6px rgba(255,255,255,0.42), inset 0 -5px 10px rgba(0,0,0,0.22)`,
      }}
    >
      <Icon className={`relative z-10 ${iconDims} drop-shadow-sm`} strokeWidth={2.2} />
    </span>
  );
};
