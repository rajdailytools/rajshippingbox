import React from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { AdsterraBanner, type AdsterraBannerVariant } from './AdsterraBanner';

interface ResponsiveAdSlotProps {
  variant: AdsterraBannerVariant;
  viewport: 'desktop-xl' | 'mobile' | 'all';
  className?: string;
}

/**
 * Mounts an AdsterraBanner ONLY when the user's viewport matches the intended
 * placement breakpoint, preventing hidden off-screen ad requests and keeping
 * desktop sidebars and mobile 320x50 units cleanly separated.
 */
export const ResponsiveAdSlot: React.FC<ResponsiveAdSlotProps> = ({
  variant,
  viewport,
  className = '',
}) => {
  const isDesktopXl = useMediaQuery('(min-width: 1280px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (viewport === 'desktop-xl' && !isDesktopXl) return null;
  if (viewport === 'mobile' && !isMobile) return null;

  return <AdsterraBanner variant={variant} className={className} />;
};
