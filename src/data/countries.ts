export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryConfig {
  slug: CountrySlug;
  name: string;
  shortName: string;
  flag: string;
  isoCode: string;
  currency: string;
  currencySymbol: string;
  defaultWeightUnit: 'kg' | 'lb';
  weightUnitLabel: string;
  defaultDimUnit: 'cm' | 'in';
  dimUnitLabel: string;
  distanceUnit: 'km' | 'mi';
  defaultDivisor: string;
  unitSystemSummary: string;
  logisticsNote: string;
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    isoCode: 'IN',
    currency: 'INR',
    currencySymbol: '₹',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'INR (₹) · kg · cm · km',
    logisticsNote:
      'Configured with INR currency and metric shipping units (kg, cm, km) commonly used for domestic Indian parcel and commercial freight planning. Always verify exact carrier rate cards and applicable GST/HS rules before booking.',
    seoTitle: 'India Shipping & Courier Calculators (INR, kg, cm) | RajShippingBox',
    seoDescription:
      'Free shipping, courier, volumetric weight, CBM, customs duty, and delivery calculators configured for India using INR, kilograms, and centimetres.',
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    isoCode: 'US',
    currency: 'USD',
    currencySymbol: '$',
    defaultWeightUnit: 'lb',
    weightUnitLabel: 'Pounds (lb)',
    defaultDimUnit: 'in',
    dimUnitLabel: 'Inches (in)',
    distanceUnit: 'mi',
    defaultDivisor: '139',
    unitSystemSummary: 'USD ($) · lb · in · mi',
    logisticsNote:
      'Configured with USD currency and imperial shipping units (lb, in, mi) used across domestic US parcel and freight workflows. Dimensional weight divisors (e.g., 139 or 166 in³/lb) vary by carrier contract.',
    seoTitle: 'USA Shipping & DIM Weight Calculators (USD, lb, in) | RajShippingBox',
    seoDescription:
      'Free US shipping, parcel, dimensional weight, freight, pallet, and delivery cost calculators pre-configured for USD, pounds, and inches.',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    isoCode: 'GB',
    currency: 'GBP',
    currencySymbol: '£',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg) / Pounds (lb)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Metric (cm) & Imperial (in)',
    distanceUnit: 'mi',
    defaultDivisor: '5000',
    unitSystemSummary: 'GBP (£) · kg / lb · cm / in',
    logisticsNote:
      'Configured with GBP currency and metric-first units with full imperial switching (kg/lb, cm/in) for UK domestic and post-Brexit cross-border parcel planning. Confirm VAT and customs rules with your carrier.',
    seoTitle: 'UK Shipping & Courier Calculators (GBP, kg/lb, cm/in) | RajShippingBox',
    seoDescription:
      'Free United Kingdom shipping, parcel, volumetric weight, freight, import duty, and delivery tools supporting GBP, metric, and imperial units.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    isoCode: 'CA',
    currency: 'CAD',
    currencySymbol: 'C$',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg) / Pounds (lb)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Metric (cm) & Imperial (in)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'CAD (C$) · kg / lb · cm / in',
    logisticsNote:
      'Configured with CAD currency and dual metric/imperial unit support (kg/lb, cm/in) for Canadian domestic shipping and cross-border North American logistics estimates.',
    seoTitle: 'Canada Shipping & Freight Calculators (CAD, kg/lb, cm/in) | RajShippingBox',
    seoDescription:
      'Free Canada shipping, courier, dimensional weight, CBM, import duty, and logistics calculators using CAD with metric and imperial units.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    isoCode: 'AU',
    currency: 'AUD',
    currencySymbol: 'A$',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '4000',
    unitSystemSummary: 'AUD (A$) · kg · cm · km',
    logisticsNote:
      'Configured with AUD currency and metric shipping units (kg, cm, km). Many Australian road couriers apply a cubic conversion of 250 kg/m³ (divisor 4000) while air express commonly uses 5000—select your carrier’s factor manually.',
    seoTitle: 'Australia Shipping & Cubic Weight Calculators (AUD, kg, cm) | RajShippingBox',
    seoDescription:
      'Free Australia shipping, courier, cubic/volumetric weight, freight, CBM, and import duty calculators configured for AUD, kg, and cm.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    isoCode: 'DE',
    currency: 'EUR',
    currencySymbol: '€',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'EUR (€) · kg · cm · km',
    logisticsNote:
      'Configured with EUR currency and metric units (kg, cm, km) suited for German domestic parcel, Euro-pallet freight, and European Union cross-border logistics calculations.',
    seoTitle: 'Germany Shipping & Freight Calculators (EUR, kg, cm) | RajShippingBox',
    seoDescription:
      'Free Germany shipping, parcel, volumetric weight, pallet load, CBM, and freight calculators configured for EUR, kilograms, and centimetres.',
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    isoCode: 'FR',
    currency: 'EUR',
    currencySymbol: '€',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'EUR (€) · kg · cm · km',
    logisticsNote:
      'Configured with EUR currency and metric units (kg, cm, km) for French domestic parcel shipping, EU road transport, and international import/export estimation.',
    seoTitle: 'France Shipping & Logistics Calculators (EUR, kg, cm) | RajShippingBox',
    seoDescription:
      'Free France shipping, courier, volumetric weight, CBM, container loading, and customs estimation tools using EUR, kg, and cm.',
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    isoCode: 'AE',
    currency: 'AED',
    currencySymbol: 'AED ',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'AED · kg · cm · km',
    logisticsNote:
      'Configured with AED currency and metric units (kg, cm, km) for UAE domestic courier, GCC road transport, air cargo, and Jebel Ali sea freight estimation.',
    seoTitle: 'UAE Shipping & Cargo Calculators (AED, kg, cm) | RajShippingBox',
    seoDescription:
      'Free UAE shipping, courier, air cargo, sea freight, CBM, container, and customs estimate calculators configured for AED, kg, and cm.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    isoCode: 'SG',
    currency: 'SGD',
    currencySymbol: 'S$',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'SGD (S$) · kg · cm · km',
    logisticsNote:
      'Configured with SGD currency and metric units (kg, cm, km) tailored for Singapore regional distribution, air freight hubs, and maritime container transshipment planning.',
    seoTitle: 'Singapore Shipping & Freight Calculators (SGD, kg, cm) | RajShippingBox',
    seoDescription:
      'Free Singapore shipping, courier, volumetric weight, CBM, container, and customs duty calculators configured for SGD, kg, and cm.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    isoCode: 'JP',
    currency: 'JPY',
    currencySymbol: '¥',
    defaultWeightUnit: 'kg',
    weightUnitLabel: 'Kilograms (kg)',
    defaultDimUnit: 'cm',
    dimUnitLabel: 'Centimetres (cm)',
    distanceUnit: 'km',
    defaultDivisor: '5000',
    unitSystemSummary: 'JPY (¥) · kg · cm · km',
    logisticsNote:
      'Configured with JPY currency and metric units (kg, cm, km) for Japan domestic parcel sizing, cross-border air/sea freight planning, and import landed cost estimation.',
    seoTitle: 'Japan Shipping & Logistics Calculators (JPY, kg, cm) | RajShippingBox',
    seoDescription:
      'Free Japan shipping, courier, volumetric weight, CBM, box size, and import duty calculators configured for JPY, kg, and cm.',
  },
];

export const COUNTRY_BY_SLUG: Record<CountrySlug, CountryConfig> = Object.fromEntries(
  COUNTRIES.map((c) => [c.slug, c]),
) as Record<CountrySlug, CountryConfig>;

export const ALL_COUNTRY_SLUGS: CountrySlug[] = COUNTRIES.map((c) => c.slug);
