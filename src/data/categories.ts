export type MainCategorySlug =
  | 'shipping-cost-calculators'
  | 'freight-calculators'
  | 'import-export-tools'
  | 'cargo-container-tools'
  | 'courier-parcel-tools'
  | 'package-volumetric-weight-tools'
  | 'delivery-time-distance-tools'
  | 'international-shipping-tools'
  | 'customs-duties-calculators'
  | 'logistics-supply-chain-tools'
  | 'warehouse-inventory-tools'
  | 'port-sea-freight-tools'
  | 'air-freight-tools'
  | 'trucking-road-transport-tools'
  | 'business-shipping-profit-tools';

export interface MainCategoryConfig {
  id: number;
  slug: MainCategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  gradientFrom: string;
  gradientTo: string;
  accentColor: string;
  badgeColor: string;
  ringColor: string;
  artworkKey: MainCategorySlug;
}

export const MAIN_CATEGORIES: MainCategoryConfig[] = [
  {
    id: 1,
    slug: 'shipping-cost-calculators',
    name: 'Shipping Cost Calculators',
    shortName: 'Shipping Cost',
    description:
      'Calculate domestic, international, express, insurance, per-unit, and comparative parcel shipping costs.',
    seoTitle: 'Shipping Cost Calculators – Free Shipping Rate & Fee Estimators | RajShippingBox',
    seoDescription:
      'Free online shipping cost calculators for domestic, international, express, insurance, per-unit, and side-by-side carrier quote estimates.',
    gradientFrom: '#7C3AED',
    gradientTo: '#3B0764',
    accentColor: '#FF7A18',
    badgeColor: '#5B21B6',
    ringColor: 'rgba(124, 58, 237, 0.35)',
    artworkKey: 'shipping-cost-calculators',
  },
  {
    id: 2,
    slug: 'freight-calculators',
    name: 'Freight Calculators',
    shortName: 'Freight',
    description:
      'Estimate ocean, air, and road freight expenses, rate per kg, and FCL vs. LCL break-even comparisons.',
    seoTitle: 'Freight Calculators – Sea, Air & Road Freight Estimators | RajShippingBox',
    seoDescription:
      'Calculate commercial sea freight, air freight, road freight, rate per kg, and FCL vs LCL comparison costs using your forwarder quotes.',
    gradientFrom: '#FF8A2B',
    gradientTo: '#EA580C',
    accentColor: '#FDE047',
    badgeColor: '#C2410C',
    ringColor: 'rgba(249, 115, 22, 0.38)',
    artworkKey: 'freight-calculators',
  },
  {
    id: 3,
    slug: 'import-export-tools',
    name: 'Import & Export Tools',
    shortName: 'Import & Export',
    description:
      'Model export expenses, import landed costs, Incoterms 2020 duties, FX conversions, and dispatch checklists.',
    seoTitle: 'Import & Export Tools – Trade Cost, Incoterms & Checklists | RajShippingBox',
    seoDescription:
      'Free import and export calculators for trade costs, landed expenses, Incoterms 2020 responsibilities, currency conversion, and export checklists.',
    gradientFrom: '#6D28D9',
    gradientTo: '#A21CAF',
    accentColor: '#38BDF8',
    badgeColor: '#701A75',
    ringColor: 'rgba(162, 28, 175, 0.32)',
    artworkKey: 'import-export-tools',
  },
  {
    id: 4,
    slug: 'cargo-container-tools',
    name: 'Cargo & Container Tools',
    shortName: 'Cargo & Container',
    description:
      'Check 20ft/40ft container loading, volume vs. payload utilization, pallet fits, CBM, and cargo weights.',
    seoTitle: 'Cargo & Container Tools – Loading, Utilization & CBM | RajShippingBox',
    seoDescription:
      'Plan container loading counts, cube vs payload utilization, pallet stacking, CBM volume, and metric/imperial cargo weights online.',
    gradientFrom: '#10B981',
    gradientTo: '#047857',
    accentColor: '#FBBF24',
    badgeColor: '#065F46',
    ringColor: 'rgba(16, 185, 129, 0.34)',
    artworkKey: 'cargo-container-tools',
  },
  {
    id: 5,
    slug: 'courier-parcel-tools',
    name: 'Courier & Parcel Tools',
    shortName: 'Courier & Parcel',
    description:
      'Calculate courier charges, domestic & express parcels, print 4×6 shipping labels, and organize tracking IDs.',
    seoTitle: 'Courier & Parcel Tools – Rates, Labels & Tracking Log | RajShippingBox',
    seoDescription:
      'Free courier rate calculators, domestic/express parcel estimators, printable 4×6 shipping labels, and local tracking organizers.',
    gradientFrom: '#2563EB',
    gradientTo: '#4338CA',
    accentColor: '#FF7A18',
    badgeColor: '#312E81',
    ringColor: 'rgba(37, 99, 235, 0.34)',
    artworkKey: 'courier-parcel-tools',
  },
  {
    id: 6,
    slug: 'package-volumetric-weight-tools',
    name: 'Package & Volumetric Weight Tools',
    shortName: 'Package & Weight',
    description:
      'Calculate DIM/volumetric weight, chargeable weight, carton sizing, CBM, and weight/dimension conversions.',
    seoTitle: 'Package & Volumetric Weight Tools – DIM, Chargeable & Sizing | RajShippingBox',
    seoDescription:
      'Compute volumetric and dimensional weight, chargeable weight comparisons, box dimensions, CBM, and exact unit conversions.',
    gradientFrom: '#9333EA',
    gradientTo: '#581C87',
    accentColor: '#FDBA74',
    badgeColor: '#5B21B6',
    ringColor: 'rgba(147, 51, 234, 0.34)',
    artworkKey: 'package-volumetric-weight-tools',
  },
  {
    id: 7,
    slug: 'delivery-time-distance-tools',
    name: 'Delivery Time & Distance Tools',
    shortName: 'Time & Distance',
    description:
      'Estimate arrival dates, count transit business days, measure hub distances, and cost last-mile routes.',
    seoTitle: 'Delivery Time & Distance Tools – ETA, Transit Days & Routes | RajShippingBox',
    seoDescription:
      'Estimate shipping arrival dates, calculate business transit days, check port-to-port distances, and compute delivery cost per km.',
    gradientFrom: '#F59E0B',
    gradientTo: '#EA580C',
    accentColor: '#5B21B6',
    badgeColor: '#9A3412',
    ringColor: 'rgba(245, 158, 11, 0.38)',
    artworkKey: 'delivery-time-distance-tools',
  },
  {
    id: 8,
    slug: 'international-shipping-tools',
    name: 'International Shipping Tools',
    shortName: 'International',
    description:
      'Plan cross-border freight, transit insurance, export costs, FX conversions, Incoterms, and export paperwork.',
    seoTitle: 'International Shipping Tools – Cross-Border Estimators | RajShippingBox',
    seoDescription:
      'Cross-border shipping calculators for international freight, insurance, export costs, user-entered currency FX, and trade documentation.',
    gradientFrom: '#0EA5E9',
    gradientTo: '#5B21B6',
    accentColor: '#FBBF24',
    badgeColor: '#3730A3',
    ringColor: 'rgba(14, 165, 233, 0.35)',
    artworkKey: 'international-shipping-tools',
  },
  {
    id: 9,
    slug: 'customs-duties-calculators',
    name: 'Customs & Duties Calculators',
    shortName: 'Customs & Duties',
    description:
      'Estimate customs duty, import VAT/GST, landed cost per unit, export charges, and invoice FX conversions.',
    seoTitle: 'Customs & Duties Calculators – Import Tax & Landed Cost | RajShippingBox',
    seoDescription:
      'Estimate customs duties, import VAT/GST, landed costs, export charges, and invoice currency conversions from your entered tariff rates.',
    gradientFrom: '#C026D3',
    gradientTo: '#4C1D95',
    accentColor: '#FDE047',
    badgeColor: '#5B21B6',
    ringColor: 'rgba(192, 38, 211, 0.34)',
    artworkKey: 'customs-duties-calculators',
  },
  {
    id: 10,
    slug: 'logistics-supply-chain-tools',
    name: 'Logistics & Supply Chain Tools',
    shortName: 'Logistics & Chain',
    description:
      'Audit fulfillment costs, inventory carrying charges, carrier comparisons, checklists, Incoterms, and tracking.',
    seoTitle: 'Logistics & Supply Chain Tools – Operations & Planning | RajShippingBox',
    seoDescription:
      'Free supply chain planning tools for fulfillment economics, inventory holding costs, quote comparisons, checklists, and tracking logs.',
    gradientFrom: '#4F46E5',
    gradientTo: '#3B0764',
    accentColor: '#FB923C',
    badgeColor: '#3730A3',
    ringColor: 'rgba(79, 70, 229, 0.35)',
    artworkKey: 'logistics-supply-chain-tools',
  },
  {
    id: 11,
    slug: 'warehouse-inventory-tools',
    name: 'Warehouse & Inventory Tools',
    shortName: 'Warehouse',
    description:
      'Size required warehouse floor area, estimate 3PL storage, calculate holding cost, turnover, and pallet layouts.',
    seoTitle: 'Warehouse & Inventory Tools – Space, Storage & Turnover | RajShippingBox',
    seoDescription:
      'Calculate warehouse space requirements, 3PL storage fees, inventory holding cost, turnover ratio, pallet loads, and carton sizing.',
    gradientFrom: '#EA580C',
    gradientTo: '#9D174D',
    accentColor: '#FDE68A',
    badgeColor: '#831843',
    ringColor: 'rgba(234, 88, 12, 0.34)',
    artworkKey: 'warehouse-inventory-tools',
  },
  {
    id: 12,
    slug: 'port-sea-freight-tools',
    name: 'Port & Sea Freight Tools',
    shortName: 'Port & Sea',
    description:
      'Calculate ocean W/M rates, compare FCL vs. LCL break-even, estimate port THC/handling, and pack containers.',
    seoTitle: 'Port & Sea Freight Tools – FCL, LCL, THC & Containers | RajShippingBox',
    seoDescription:
      'Ocean shipping calculators for sea freight W/M pricing, FCL vs LCL comparison, port handling/THC estimates, CBM, and container utilization.',
    gradientFrom: '#0284C7',
    gradientTo: '#1E3A8A',
    accentColor: '#FF7A18',
    badgeColor: '#1E40AF',
    ringColor: 'rgba(2, 132, 199, 0.35)',
    artworkKey: 'port-sea-freight-tools',
  },
  {
    id: 13,
    slug: 'air-freight-tools',
    name: 'Air Freight Tools',
    shortName: 'Air Freight',
    description:
      'Compute IATA air cargo chargeable weight, fuel/security surcharges, express estimates, and rate per kg.',
    seoTitle: 'Air Freight Tools – Air Cargo Cost & Chargeable Weight | RajShippingBox',
    seoDescription:
      'Air cargo calculators for IATA volumetric/chargeable weight, FSC/SCC surcharges, air freight rate per kg, and priority express pricing.',
    gradientFrom: '#7C3AED',
    gradientTo: '#0284C7',
    accentColor: '#FBBF24',
    badgeColor: '#4C1D95',
    ringColor: 'rgba(124, 58, 237, 0.34)',
    artworkKey: 'air-freight-tools',
  },
  {
    id: 14,
    slug: 'trucking-road-transport-tools',
    name: 'Trucking & Road Transport Tools',
    shortName: 'Trucking & Road',
    description:
      'Calculate truck load capacity, FTL/LTL road freight, cost per km/mile, delivery fuel needs, and route distance.',
    seoTitle: 'Trucking & Road Transport Tools – Truck Load, Fuel & Cost/KM | RajShippingBox',
    seoDescription:
      'Road freight calculators for truck load capacity, FTL/LTL shipping cost, delivery cost per km, trip fuel volume, and route distance.',
    gradientFrom: '#16A34A',
    gradientTo: '#0F766E',
    accentColor: '#FBBF24',
    badgeColor: '#166534',
    ringColor: 'rgba(22, 163, 74, 0.34)',
    artworkKey: 'trucking-road-transport-tools',
  },
  {
    id: 15,
    slug: 'business-shipping-profit-tools',
    name: 'Business Shipping & Profit Tools',
    shortName: 'Business & Profit',
    description:
      'Analyze shipping profit margins, customer shipping markups, cost per unit, quote comparisons, and fulfillment.',
    seoTitle: 'Business Shipping & Profit Tools – Margin, Markup & Unit Cost | RajShippingBox',
    seoDescription:
      'Protect e-commerce margins with shipping profit, markup, cost-per-unit, carrier quote comparison, and order fulfillment calculators.',
    gradientFrom: '#DB2777',
    gradientTo: '#5B21B6',
    accentColor: '#FDE047',
    badgeColor: '#831843',
    ringColor: 'rgba(219, 39, 119, 0.34)',
    artworkKey: 'business-shipping-profit-tools',
  },
];

export const MAIN_CATEGORY_BY_SLUG: Record<MainCategorySlug, MainCategoryConfig> =
  Object.fromEntries(MAIN_CATEGORIES.map((c) => [c.slug, c])) as Record<
    MainCategorySlug,
    MainCategoryConfig
  >;

export const ALL_MAIN_CATEGORY_SLUGS: MainCategorySlug[] = MAIN_CATEGORIES.map(
  (c) => c.slug,
);
