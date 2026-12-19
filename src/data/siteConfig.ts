export const SITE_CONFIG = {
  name: 'RajShippingBox',
  domain: 'https://rajshippingbox.online',
  infoSiteUrl: 'https://rajshippingbox.info',
  parentNetwork: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  tagline: 'Ship Smarter. Deliver Faster.',
  email: 'rajshippingbox@gmail.com',
  heading: 'Free Shipping & Logistics Tools',
  description:
    'Calculate shipping costs, courier charges, freight rates, dimensional weight, CBM volume, container capacity, customs estimates, and delivery timelines across 10 countries.',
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
  { label: 'Shipping Tools', to: '/shipping-tools' },
  { label: 'Freight Tools', to: '/freight-tools' },
  { label: 'Weight Tools', to: '/weight-calculators' },
  { label: 'Countries', to: '/#explore-countries' },
  { label: 'About', to: '/about' },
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
    route: '/shipping-tools',
    description:
      'Estimate domestic, international, express, courier, and shipping insurance costs plus compare carrier quotes and margins.',
  },
  {
    id: 'freight-tools',
    label: 'Freight & Container Tools',
    shortLabel: 'FREIGHT',
    route: '/freight-tools',
    description:
      'Calculate ocean and air freight charges, container loading counts, pallet load capacity, and cubic metre (CBM) volume.',
  },
  {
    id: 'weight-calculators',
    label: 'Weight & Volume Calculators',
    shortLabel: 'WEIGHT',
    route: '/weight-calculators',
    description:
      'Compute volumetric and dimensional weight, compare chargeable weight, size cartons, and convert weight & dimension units.',
  },
  {
    id: 'customs-duty',
    label: 'Customs & International',
    shortLabel: 'CUSTOMS',
    route: '/shipping-tools?category=customs-duty',
    description:
      'Estimate customs duty, import VAT/GST, landed cost, user-entered currency conversions, and Incoterms responsibilities.',
  },
  {
    id: 'planning-labels',
    label: 'Delivery, Warehouse & Labels',
    shortLabel: 'LOGISTICS',
    route: '/shipping-tools?category=planning-labels',
    description:
      'Plan delivery dates, route distances, fuel/km costs, warehouse storage, inventory holding, checklists, labels, and tracking.',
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
