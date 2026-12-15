import React, { useMemo } from 'react';

export type AdsterraBannerVariant = '160x300' | '160x600' | '300x250' | '320x50';

interface AdsterraUnitConfig {
  key: string;
  width: number;
  height: number;
  src: string;
}

export const ADSTERRA_UNITS: Record<AdsterraBannerVariant, AdsterraUnitConfig> = {
  '160x300': {
    key: '482c4f2363dc5d28b09e4f72065af17e',
    width: 160,
    height: 300,
    src: 'https://bauval.org/22/482c4f2363dc5d28b09e4f72065af17e',
  },
  '160x600': {
    key: '380b1000aef67414b883f43ff7cfb00c',
    width: 160,
    height: 600,
    src: 'https://bauval.org/22/380b1000aef67414b883f43ff7cfb00c',
  },
  '300x250': {
    key: 'dd58356e850be8003fe2ce37b0b82422',
    width: 300,
    height: 250,
    src: 'https://bauval.org/22/dd58356e850be8003fe2ce37b0b82422',
  },
  '320x50': {
    key: 'b5354a71a59ece0ad7becd179d1afa7c',
    width: 320,
    height: 50,
    src: 'https://bauval.org/22/b5354a71a59ece0ad7becd179d1afa7c',
  },
};

interface AdsterraBannerProps {
  variant: AdsterraBannerVariant;
  className?: string;
}

/**
 * Renders an Adsterra iframe banner inside an isolated iframe document so that
 * each unit's global `atOptions` object never overwrites another banner on the
 * same page, while reserving exact width/height to prevent layout shift (CLS).
 */
export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({ variant, className = '' }) => {
  const unit = ADSTERRA_UNITS[variant];

  const srcDoc = useMemo(
    () => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${unit.width}px;
        height: ${unit.height}px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${unit.key}',
        'format' : 'iframe',
        'height' : ${unit.height},
        'width' : ${unit.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${unit.src}"></script>
  </body>
</html>`,
    [unit.height, unit.key, unit.src, unit.width],
  );

  return (
    <aside
      aria-label="Advertisement"
      className={`rsb-ad-slot flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[10px] font-medium tracking-wider uppercase text-[#64748B]/80 dark:text-[#94A3B8]/80 mb-1.5 select-none">
        Advertisement
      </span>
      <div
        className="rounded-xl overflow-hidden border border-[#DCE6EE]/80 dark:border-[#1E3A52]/80 bg-white/60 dark:bg-[#0F2133]/60 flex items-center justify-center shrink-0"
        style={{ width: `${unit.width}px`, height: `${unit.height}px` }}
      >
        <iframe
          title={`Sponsored content ${variant}`}
          srcDoc={srcDoc}
          width={unit.width}
          height={unit.height}
          loading="lazy"
          scrolling="no"
          frameBorder={0}
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
          className="block border-0 overflow-hidden"
        />
      </div>
    </aside>
  );
};
