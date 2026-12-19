import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { MAIN_NAV } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const isNavActive = (to: string, routerActive: boolean) => {
    if (to === '/#explore-countries') {
      return pathname === '/' && hash === '#explore-countries';
    }
    if (to === '/') {
      return pathname === '/' && hash !== '#explore-countries';
    }
    return routerActive;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0B1726]/95 backdrop-blur-md border-b border-[#DCE7F1] dark:border-[#1E3A52]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo (exact RajToolBox placement & sizing) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg"
          aria-label="RajShippingBox Home"
        >
          <BrandLogo />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const active = isNavActive(item.to, isActive);
                return `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  active
                    ? 'text-[#075985] dark:text-[#38BDF8] border-[#075985] dark:border-[#38BDF8]'
                    : 'text-[#102A43] dark:text-[#CBD5E1] border-transparent hover:text-[#0284C7] dark:hover:text-white'
                }`;
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: RajToolBox-matched rounded-xl icon buttons (Search, Dark Mode, Mobile Menu) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search shipping tools"
            title="Search shipping tools"
            className="w-10 h-10 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-white dark:bg-[#0F2133] text-[#075985] dark:text-[#38BDF8] hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="w-10 h-10 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-white dark:bg-[#0F2133] text-[#075985] dark:text-[#FBBF24] hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-xl border border-[#DCE7F1] dark:border-[#1E3A52] bg-white dark:bg-[#0F2133] text-[#102A43] dark:text-white hover:bg-[#F1F7FC] dark:hover:bg-[#162D45] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DCE7F1] dark:border-[#1E3A52] bg-white dark:bg-[#0B1726] px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => {
                  const active = isNavActive(item.to, isActive);
                  return `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#075985]/10 text-[#075985] dark:bg-[#0284C7]/25 dark:text-[#38BDF8]'
                      : 'text-[#102A43] dark:text-[#CBD5E1] hover:bg-[#F1F7FC] dark:hover:bg-[#0F2133]'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
