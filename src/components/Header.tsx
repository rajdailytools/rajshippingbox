import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowLeftRight,
  Heart,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Package,
  Search,
  Sun,
  Truck,
  X,
} from 'lucide-react';
import { MAIN_NAV, QUICK_STRIP_NAV } from '../data/siteConfig';
import { MAIN_CATEGORIES } from '../data/categories';
import { useBookmarks } from '../hooks/useBookmarks';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const STRIP_ICON: Record<string, React.ReactNode> = {
  package: <Package className="w-4 h-4 text-[#FF7A18] shrink-0" />,
  truck: <Truck className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />,
  exchange: <ArrowLeftRight className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />,
  layers: <Layers className="w-4 h-4 text-[#5B21B6] dark:text-[#C4B5FD] shrink-0" />,
  grid: <LayoutGrid className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C] shrink-0" />,
};

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { bookmarks } = useBookmarks();

  const isNavActive = (to: string, routerActive: boolean) => {
    if (to === '/') {
      return pathname === '/';
    }
    if (to === '/categories') {
      return pathname === '/categories' || pathname.startsWith('/category/');
    }
    if (to === '/shipping-tools') {
      return (
        pathname.startsWith('/shipping-tools') ||
        pathname.startsWith('/freight-tools') ||
        pathname.startsWith('/weight-calculators') ||
        pathname.startsWith('/tools/')
      );
    }
    if (to === '/guides/') {
      return (
        pathname.startsWith('/guides') ||
        pathname.startsWith('/articles') ||
        pathname.startsWith('/logistics-guides')
      );
    }
    if (to === '/about/') {
      return pathname === '/about' || pathname === '/about/';
    }
    return routerActive;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#140A2B]/95 backdrop-blur-md border-b border-[#E9DDFB] dark:border-[#331D5E] shadow-[0_2px_16px_rgba(91,33,182,0.06)]">
      {/* SINGLE Main Header Bar:
          - Mobile/Tablet (<lg): Left Hamburger | Center Single BrandLogo | Right Icons
          - Desktop (lg+): Left Single BrandLogo | Center Main Nav | Right Icons */}
      <div className="max-w-7xl mx-auto px-2.5 min-[375px]:px-3.5 sm:px-6 lg:px-8 h-15 sm:h-[68px] grid grid-cols-[auto_1fr_auto] lg:flex lg:justify-between items-center gap-1.5 min-[375px]:gap-2.5 lg:gap-4">
        {/* Mobile/Tablet Left: Purple Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-xl min-[375px]:rounded-2xl text-white flex items-center justify-center shrink-0 transition-transform active:scale-95 hover:scale-105 cursor-pointer shadow-[0_5px_14px_rgba(91,33,182,0.34)] lg:hidden"
          style={{
            background: 'linear-gradient(135deg, #6D28D9 0%, #3B0764 100%)',
          }}
        >
          {mobileMenuOpen ? <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" /> : <Menu className="w-4.5 h-4.5 sm:w-5 sm:h-5" />}
        </button>

        {/* Single Brand Logo (Centered on Mobile/Tablet, Left on Desktop) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="justify-self-center lg:justify-self-start flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl shrink-0"
          aria-label="RajShippingBox Home"
        >
          <BrandLogo showSubtitle />
        </Link>

        {/* Desktop Center: Main Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const active = isNavActive(item.to, isActive);
                return `text-sm font-bold whitespace-nowrap shrink-0 transition-colors py-1.5 border-b-2 ${
                  active
                    ? 'text-[#5B21B6] dark:text-[#FDBA74] border-[#FF7A18]'
                    : 'text-[#17113A] dark:text-purple-100/90 border-transparent hover:text-[#5B21B6] dark:hover:text-[#FDBA74]'
                }`;
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search, Saved/Heart, Glowing Theme Toggle */}
        <div className="flex items-center gap-0.5 min-[375px]:gap-1 sm:gap-2 shrink-0 justify-self-end">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search shipping tools"
            title="Search shipping tools"
            className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-10 sm:h-10 rounded-full text-[#17113A] dark:text-purple-100 hover:bg-[#EDE9FE] dark:hover:bg-[#26144A] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] cursor-pointer"
          >
            <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </button>

          <Link
            to="/saved"
            aria-label={`Saved tools (${bookmarks.length})`}
            title="Saved tools"
            className="relative w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-10 sm:h-10 rounded-full text-[#17113A] dark:text-purple-100 hover:bg-[#EDE9FE] dark:hover:bg-[#26144A] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            <Heart
              className={`w-4.5 h-4.5 sm:w-5 sm:h-5 ${bookmarks.length > 0 ? 'text-[#EA580C] fill-[#FF7A18]' : ''}`}
              strokeWidth={2.2}
            />
            {bookmarks.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#5B21B6] px-1 text-[9px] font-extrabold text-white shadow-sm">
                {bookmarks.length > 9 ? '9+' : bookmarks.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 sm:w-10 sm:h-10 rounded-full text-[#FDE047] flex items-center justify-center transition-transform active:scale-95 hover:scale-105 cursor-pointer shadow-[0_4px_12px_rgba(91,33,182,0.4)] ml-0.5"
            style={{
              background:
                theme === 'dark'
                  ? 'linear-gradient(135deg, #FF9E3D 0%, #EA580C 100%)'
                  : 'linear-gradient(135deg, #5B21B6 0%, #2E1065 100%)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white" strokeWidth={2.4} />
            ) : (
              <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#FDE047]" strokeWidth={2.4} />
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Category Navigation Strip */}
      <nav
        aria-label="Quick category navigation"
        className="border-t border-[#EDE9FE] dark:border-[#2A1650] bg-[#FAF8FF]/95 dark:bg-[#190D35]/95"
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="rsb-no-scrollbar flex items-center justify-start md:justify-between overflow-x-auto py-1.5 scroll-smooth">
            {QUICK_STRIP_NAV.map((item, idx) => (
              <React.Fragment key={item.to}>
                {idx > 0 && (
                  <span
                    className="h-4 w-px shrink-0 bg-[#E9DDFB] dark:bg-[#331D5E]"
                    aria-hidden="true"
                  />
                )}
                <Link
                  to={item.to}
                  className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 sm:px-3.5 py-1.5 text-xs sm:text-[13px] font-bold text-[#17113A] transition-colors hover:bg-[#EDE9FE]/80 hover:text-[#5B21B6] dark:text-purple-100/90 dark:hover:bg-[#2B1756] dark:hover:text-[#FDBA74] md:flex-1 whitespace-nowrap"
                >
                  {STRIP_ICON[item.iconKey]}
                  <span>{item.label}</span>
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E9DDFB] dark:border-[#331D5E] bg-white dark:bg-[#140A2B] px-4 py-4 shadow-2xl max-h-[75vh] overflow-y-auto">
          <nav aria-label="Mobile drawer navigation" className="flex flex-col space-y-1">
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => {
                  const active = isNavActive(item.to, isActive);
                  return `px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#3B1D73]/50 dark:text-[#FDBA74]'
                      : 'text-[#17113A] dark:text-purple-100 hover:bg-[#FAF8FF] dark:hover:bg-[#211042]'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#E9DDFB] dark:border-[#331D5E]">
            <p className="px-2 mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#5B21B6] dark:text-purple-300">
              All 15 Categories
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {MAIN_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:bg-[#FAF8FF] hover:text-[#5B21B6] dark:text-purple-200/80 dark:hover:bg-[#211042]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
