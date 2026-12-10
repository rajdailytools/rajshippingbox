export const SITE_CONFIG = {
  name: 'RajShippingBox',
  domain: 'https://rajshippingbox.online',
  parentNetwork: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  tagline: 'Ship Smarter. Deliver Faster.',
  email: 'rajshippingbox@gmail.com',
  heading: 'Shipping & Logistics Calculators and Tools',
  description:
    'Calculate shipping costs, freight charges, volumetric weight, container capacity, customs estimates and delivery timelines using free online shipping tools.',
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
  { label: 'Weight Calculators', to: '/weight-calculators' },
  { label: 'Logistics Guides', to: '/logistics-guides' },
  { label: 'Articles', to: '/articles' },
  { label: 'About Us', to: '/about' },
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
      'Estimate domestic, international, courier, and e-commerce shipping costs and profit margins using transparent rate inputs.',
  },
  {
    id: 'freight-tools',
    label: 'Freight & Container Tools',
    shortLabel: 'FREIGHT',
    route: '/freight-tools',
    description:
      'Calculate ocean and air freight charges, container loading counts, and cubic metre (CBM) volume for commercial cargo.',
  },
  {
    id: 'weight-calculators',
    label: 'Weight & Volume Calculators',
    shortLabel: 'WEIGHT',
    route: '/weight-calculators',
    description:
      'Compute volumetric weight, compare chargeable weight against gross weight, size boxes, and convert cargo weight units.',
  },
  {
    id: 'customs-duty',
    label: 'Customs & Import Duty',
    shortLabel: 'CUSTOMS',
    route: '/shipping-tools?category=customs-duty',
    description:
      'Estimate customs duty, import VAT/GST, and landed cost totals from user-entered declared values and tariff rates.',
  },
  {
    id: 'planning-labels',
    label: 'Transit, Labels & Tracking',
    shortLabel: 'PLANNING',
    route: '/shipping-tools?category=planning-labels',
    description:
      'Plan delivery dates, measure transit durations, estimate route distances, print shipping labels, and organize tracking numbers locally.',
  },
];
