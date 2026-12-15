import React, { useEffect, useRef } from 'react';

const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/619cb28e93be44a7e6c891689ccf49f8';
const NATIVE_CONTAINER_ID = 'container-619cb28e93be44a7e6c891689ccf49f8';

interface AdsterraNativeBannerProps {
  className?: string;
}

/**
 * Renders the exact Adsterra Native Banner container ID and injects its async
 * script safely once per container mount with full error resilience.
 */
export const AdsterraNativeBanner: React.FC<AdsterraNativeBannerProps> = ({ className = '' }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = wrapperRef.current;
    if (!host) return;

    // Avoid duplicate script injection in the same host container
    if (host.querySelector(`script[src="${NATIVE_SCRIPT_SRC}"]`)) {
      return;
    }

    try {
      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.src = NATIVE_SCRIPT_SRC;
      script.onerror = () => {
        // Fail silently if blocked by ad blockers or network rules
      };
      host.insertBefore(script, host.firstChild);
    } catch {
      // Never allow ad script initialization to interrupt application rendering
    }

    return () => {
      try {
        const existingScript = host.querySelector(`script[src="${NATIVE_SCRIPT_SRC}"]`);
        if (existingScript && existingScript.parentNode === host) {
          host.removeChild(existingScript);
        }
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  return (
    <aside
      aria-label="Sponsored recommendations"
      className={`rsb-ad-slot rounded-2xl border border-[#DCE6EE]/80 dark:border-[#1E3A52]/80 bg-white/80 dark:bg-[#0F2133]/80 p-4 sm:p-5 min-h-[140px] ${className}`}
    >
      <p className="text-[10px] font-medium tracking-wider uppercase text-[#64748B]/80 dark:text-[#94A3B8]/80 mb-3 text-center select-none">
        Sponsored Content
      </p>
      <div ref={wrapperRef} className="w-full overflow-hidden">
        <div id={NATIVE_CONTAINER_ID} />
      </div>
    </aside>
  );
};
