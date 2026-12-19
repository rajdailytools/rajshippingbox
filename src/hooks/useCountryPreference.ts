import { useCallback, useEffect, useState } from 'react';
import { COUNTRY_BY_SLUG, type CountrySlug } from '../data/countries';

const COUNTRY_KEY = 'rajshippingbox_preferred_country';
const REMEMBER_KEY = 'rajshippingbox_remember_country';

export function useCountryPreference() {
  const [remember, setRememberState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(REMEMBER_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [preferredCountry, setPreferredCountryState] = useState<'all' | CountrySlug>(() => {
    if (typeof window === 'undefined') return 'all';
    try {
      const shouldRemember = window.localStorage.getItem(REMEMBER_KEY) === 'true';
      if (!shouldRemember) return 'all';
      const saved = window.localStorage.getItem(COUNTRY_KEY) as CountrySlug | null;
      return saved && saved in COUNTRY_BY_SLUG ? saved : 'all';
    } catch {
      return 'all';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(REMEMBER_KEY, remember ? 'true' : 'false');
      if (remember && preferredCountry !== 'all') {
        window.localStorage.setItem(COUNTRY_KEY, preferredCountry);
      } else if (!remember) {
        window.localStorage.removeItem(COUNTRY_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [remember, preferredCountry]);

  const setPreferredCountry = useCallback((country: 'all' | CountrySlug) => {
    setPreferredCountryState(country);
    try {
      if (country === 'all') {
        window.localStorage.removeItem(COUNTRY_KEY);
      } else if (window.localStorage.getItem(REMEMBER_KEY) === 'true') {
        window.localStorage.setItem(COUNTRY_KEY, country);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setRemember = useCallback(
    (enabled: boolean) => {
      setRememberState(enabled);
      try {
        window.localStorage.setItem(REMEMBER_KEY, enabled ? 'true' : 'false');
        if (enabled && preferredCountry !== 'all') {
          window.localStorage.setItem(COUNTRY_KEY, preferredCountry);
        } else if (!enabled) {
          window.localStorage.removeItem(COUNTRY_KEY);
        }
      } catch {
        // Ignore storage errors
      }
    },
    [preferredCountry],
  );

  return { preferredCountry, setPreferredCountry, remember, setRemember };
}
