import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';

interface MobileNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  match: (pathname: string, hash: string) => boolean;
}

const ITEMS: MobileNavItem[] = [
  {
    label: 'Home',
    to: '/',
    icon: Home,
    match: (p, h) => p === '/' && !h.includes('explore-countries'),
  },
  {
    label: 'Tools',
    to: '/shipping-tools',
    icon: Wrench,
    match: (p) =>
      p.startsWith('/shipping-tools') ||
      p.startsWith('/freight-tools') ||
      p.startsWith('/weight-calculators') ||
      p.startsWith('/tools/'),
  },
  {
    label: 'Categories',
    to: '/categories',
    icon: LayoutGrid,
    match: (p) => p === '/categories' || p.startsWith('/category/'),
  },
  {
    label: 'Countries',
    to: '/#explore-countries',
    icon: Globe,
    match: (p, h) => p.startsWith('/country/') || (p === '/' && h.includes('explore-countries')),
  },
  {
    label: 'Saved',
    to: '/saved',
    icon: Bookmark,
    match: (p) => p === '/saved',
  },
];

export const MobileBottomNav: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { bookmarks } = useBookmarks();

  return (
    <nav
      aria-label="Mobile navigation"
      className="rsb-mobile-nav fixed inset-x-0 bottom-0 z-40 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div
        className="mx-auto grid max-w-lg grid-cols-5 items-center rounded-[28px] border border-purple-400/25 p-1.5 shadow-[0_-6px_28px_rgba(59,7,100,0.34)]"
        style={{
          background: 'linear-gradient(135deg, #3B0764 0%, #5B21B6 55%, #3B0764 100%)',
        }}
      >
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname, hash);
          const showBadge = item.label === 'Saved' && bookmarks.length > 0;

          return (
            <Link
              key={item.label}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-[22px] py-2 text-[11px] font-bold transition-all duration-200 ${
                active
                  ? 'text-white shadow-[0_6px_16px_rgba(255,122,24,0.45)]'
                  : 'text-purple-100/85 hover:text-white'
              }`}
              style={
                active
                  ? { background: 'linear-gradient(180deg, #FFA23E 0%, #FF7A18 52%, #EA580C 100%)' }
                  : undefined
              }
            >
              <span className="relative">
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                {showBadge && (
                  <span
                    className={`absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-extrabold leading-none ${
                      active ? 'bg-[#3B0764] text-white' : 'bg-[#FF7A18] text-white'
                    }`}
                  >
                    {bookmarks.length > 9 ? '9+' : bookmarks.length}
                  </span>
                )}
              </span>
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
