export const SITE_CONFIG = {
  name: 'RajShippingBox',
  domain: 'https://www.rajshippingbox.online',
  parentNetwork: 'RajToolBox Network',
  parentWebsite: 'https://www.rajtoolbox.com/',
  founder: 'Raj Singh Sengar',
  founderQualification: 'B.Sc. Physics',
  founderRole: 'Founder of RajToolBox Network',
  founderPhoto: '/assets/aistudio/1798105788942_f4e31304.jpg',
  founderPhotoAlt: 'Raj Singh Sengar – Founder of RajToolBox Network',
  tagline: 'Ship Smarter. Calculate Better.',
  email: 'rajdailytools@gmail.com',
  heading: 'Shipping & Logistics Tools Platform',
  description:
    'Calculate shipping costs, freight charges, package weight, delivery estimates, import-export expenses and logistics costs with easy-to-use online tools and practical guides.',
  images: {
    heroPort: '/src/assets/images/hero_cargo_port_1796893731232.jpg',
    airFreight: '/src/assets/images/air_freight_cargo_1796893831274.jpg',
    warehouse: '/src/assets/images/warehouse_fulfillment_1796893734724.jpg',
    containerYard: '/src/assets/images/container_terminal_yard_1796893758691.jpg',
  },
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Tools', to: '/shipping-tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'Guides', to: '/guides/' },
  { label: 'About', to: '/about/' },
  { label: 'Saved Tools', to: '/saved' },
];

export const QUICK_STRIP_NAV: { label: string; to: string; iconKey: string }[] = [
  { label: 'Shipping Tools', to: '/category/shipping-cost-calculators', iconKey: 'package' },
  { label: 'Freight Calculators', to: '/category/freight-calculators', iconKey: 'truck' },
  { label: 'Import / Export', to: '/category/import-export-tools', iconKey: 'exchange' },
  { label: 'Logistics Tools', to: '/category/logistics-supply-chain-tools', iconKey: 'layers' },
  { label: 'More Tools', to: '/categories', iconKey: 'grid' },
];

export type ToolCategoryId =
  | 'shipping-tools'
  | 'freight-tools'
  | 'weight-calculators'
  | 'customs-duty'
  | 'planning-labels';

export interface ToolCategoryMeta {
  id: ToolCategoryId;
  label: string;
  shortLabel: string;
  route: string;
  description: string;
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  {
    id: 'shipping-tools',
    label: 'Shipping & Cost Tools',
    shortLabel: 'SHIPPING',
    route: '/category/shipping-cost-calculators',
    description:
      'Estimate domestic, international, express, courier, per-unit, and shipping insurance costs plus compare carrier quotes.',
  },
  {
    id: 'freight-tools',
    label: 'Freight & Container Tools',
    shortLabel: 'FREIGHT',
    route: '/category/freight-calculators',
    description:
      'Calculate ocean, air, and road freight charges, container loading and utilization, pallet capacity, and CBM volume.',
  },
  {
    id: 'weight-calculators',
    label: 'Weight & Volume Calculators',
    shortLabel: 'WEIGHT',
    route: '/category/package-volumetric-weight-tools',
    description:
      'Compute volumetric and dimensional weight, compare chargeable weight, size cartons, and convert weight & dimension units.',
  },
  {
    id: 'customs-duty',
    label: 'Customs & Import-Export',
    shortLabel: 'CUSTOMS',
    route: '/category/import-export-tools',
    description:
      'Estimate export costs, customs duty, import VAT/GST, landed cost, currency conversions, and Incoterms responsibilities.',
  },
  {
    id: 'planning-labels',
    label: 'Logistics, Warehouse & Labels',
    shortLabel: 'LOGISTICS',
    route: '/category/logistics-supply-chain-tools',
    description:
      'Plan delivery dates, route distances, trucking costs, warehouse space, inventory turnover, checklists, labels, and tracking.',
  },
];

export const FILTER_CATEGORIES = [
  'Courier Tools',
  'Parcel Calculators',
  'Freight Calculators',
  'Cargo Tools',
  'International Shipping',
  'Delivery Planning',
  'Package Weight',
  'Shipping Cost',
  'Customs and Duties',
  'Logistics Planning',
  'Warehouse Tools',
  'Transportation Tools',
] as const;

export type FilterCategory = (typeof FILTER_CATEGORIES)[number];

export const TRANSPORT_MODES = [
  'Road',
  'Air',
  'Sea',
  'Rail',
  'Courier',
  'Multimodal',
] as const;

export type TransportMode = (typeof TRANSPORT_MODES)[number];

export const TOOL_TYPES = [
  'All Tools',
  'Calculators',
  'Converters',
  'Estimators',
  'Planners',
  'Checkers',
  'Trackers',
  'Generators',
] as const;

export type ToolType = Exclude<(typeof TOOL_TYPES)[number], 'All Tools'>;

export const PACKAGE_TYPES = [
  'Documents',
  'Small Parcels',
  'Large Packages',
  'Boxes',
  'Pallets',
  'Cargo',
] as const;

export type PackageType = (typeof PACKAGE_TYPES)[number];
