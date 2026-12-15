import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MONETAG_IPP_ZONE = '12500105';
const MONETAG_IPP_SRC = 'https://nap5k.com/tag.min.js';

const MONETAG_VIGNETTE_ZONE = '12500107';
const MONETAG_VIGNETTE_SRC = 'https://n6wxm.com/vignette.min.js';
const VIGNETTE_COOLDOWN_KEY = 'rsb_vignette_last_loaded';
const VIGNETTE_COOLDOWN_MS = 10 * 60 * 1000; // Limit vignette initialization frequency to once per 10 minutes per session

const HILLTOP_SRC =
  '//puzzled-society.com/b-X.Vpsnd/GolU0wYZWucK/LelmM9BuuZSUgldkCP/Toc_3PMGzAQi4/MBD/E/t/NkzIclzsNjD/gSwjNeQQ';

const AD_FREE_ROUTES = new Set([
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/disclaimer',
]);

/**
 * Loads global Monetag (In-Page Push + frequency-limited Vignette) and HilltopAds
 * scripts safely at most once per page session on eligible public content routes,
 * with strict error isolation so blocked networks never break calculators.
 */
export const GlobalAdNetworks: React.FC = () => {
  const { pathname } = useLocation();
  const isEligibleRoute = !AD_FREE_ROUTES.has(pathname);

  useEffect(() => {
    if (!isEligibleRoute || typeof document === 'undefined') return;

    const targetParent = [document.documentElement, document.body].filter(Boolean).pop();
    if (!targetParent) return;

    // 1. Monetag In-Page Push (Zone 12500105) — load strictly once
    if (!document.querySelector('script[data-rsb-ad="monetag-ipp-12500105"]')) {
      try {
        const s = document.createElement('script');
        s.dataset.zone = MONETAG_IPP_ZONE;
        s.src = MONETAG_IPP_SRC;
        s.async = true;
        s.setAttribute('data-rsb-ad', 'monetag-ipp-12500105');
        s.onerror = () => {};
        targetParent.appendChild(s);
      } catch {
        // Ignore network/ad-blocker failures
      }
    }

    // 2. HilltopAds Non-Intrusive Script — load strictly once
    if (!document.querySelector('script[data-rsb-ad="hilltopads-main"]')) {
      try {
        const s = document.createElement('script') as HTMLScriptElement & {
          settings?: Record<string, unknown>;
        };
        const l = document.currentScript || document.scripts[document.scripts.length - 1];
        s.settings = {};
        s.src = HILLTOP_SRC;
        s.async = true;
        s.referrerPolicy = 'no-referrer-when-downgrade';
        s.setAttribute('data-rsb-ad', 'hilltopads-main');
        s.onerror = () => {};
        if (l && l.parentNode) {
          l.parentNode.insertBefore(s, l);
        } else {
          targetParent.appendChild(s);
        }
      } catch {
        // Ignore network/ad-blocker failures
      }
    }

    // 3. Monetag Vignette (Zone 12500107) — limited frequency per session & non-blocking
    let vignetteTimer: number | undefined;
    if (!document.querySelector('script[data-rsb-ad="monetag-vignette-12500107"]')) {
      let allowVignette = true;
      try {
        const lastRaw = window.sessionStorage.getItem(VIGNETTE_COOLDOWN_KEY);
        if (lastRaw) {
          const elapsed = Date.now() - Number(lastRaw);
          if (!Number.isNaN(elapsed) && elapsed < VIGNETTE_COOLDOWN_MS) {
            allowVignette = false;
          }
        }
      } catch {
        allowVignette = true;
      }

      if (allowVignette) {
        vignetteTimer = window.setTimeout(() => {
          if (document.querySelector('script[data-rsb-ad="monetag-vignette-12500107"]')) return;
          try {
            const parent = [document.documentElement, document.body].filter(Boolean).pop();
            if (!parent) return;
            const s = document.createElement('script');
            s.dataset.zone = MONETAG_VIGNETTE_ZONE;
            s.src = MONETAG_VIGNETTE_SRC;
            s.async = true;
            s.setAttribute('data-rsb-ad', 'monetag-vignette-12500107');
            s.onerror = () => {};
            parent.appendChild(s);
            window.sessionStorage.setItem(VIGNETTE_COOLDOWN_KEY, String(Date.now()));
          } catch {
            // Ignore storage or ad-blocker errors
          }
        }, 4000);
      }
    }

    return () => {
      if (vignetteTimer !== undefined) {
        window.clearTimeout(vignetteTimer);
      }
    };
  }, [isEligibleRoute]);

  return null;
};
