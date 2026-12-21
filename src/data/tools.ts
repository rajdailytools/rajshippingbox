import type {
  FilterCategory,
  PackageType,
  ToolCategoryId,
  ToolType,
  TransportMode,
} from './siteConfig';
import { ALL_COUNTRY_SLUGS, type CountrySlug } from './countries';
import {
  MAIN_CATEGORY_BY_SLUG,
  type MainCategorySlug,
} from './categories';
import { EXTRA_TOOLS } from './toolsExtra';
import { EXTRA_TOOLS_2 } from './toolsExtra2';

export type ToolIconName =
  | 'Calculator'
  | 'Globe'
  | 'Truck'
  | 'Box'
  | 'Scale'
  | 'Ship'
  | 'Container'
  | 'Boxes'
  | 'ArrowLeftRight'
  | 'Calendar'
  | 'Clock'
  | 'MapPin'
  | 'Landmark'
  | 'Receipt'
  | 'Package'
  | 'Printer'
  | 'BookmarkCheck'
  | 'TrendingUp'
  | 'Home'
  | 'Zap'
  | 'Shield'
  | 'Ruler'
  | 'Layers'
  | 'Route'
  | 'Fuel'
  | 'Warehouse'
  | 'BarChart3'
  | 'Coins'
  | 'FileText'
  | 'ClipboardCheck'
  | 'GitCompare'
  | 'PackageCheck';

export interface ToolFaq {
  question: string;
  answer: string;
}

export type ToolStatus = 'published' | 'draft';

export interface ToolManagementMeta {
  status: ToolStatus;
  countries: CountrySlug[];
  filterCategories: FilterCategory[];
  transportModes: TransportMode[];
  toolType: ToolType;
  packageTypes: PackageType[];
  supportedUnits: string[];
  supportsCurrency: boolean;
  keywords: string[];
  addedOrder: number;
  dateAdded: string;
  howToUse: string[];
  limitations: string[];
}

export interface ToolDefinition extends ToolManagementMeta {
  id: string;
  slug: string;
  name: string;
  category: ToolCategoryId;
  categoryTag: string;
  featured: boolean;
  icon: ToolIconName;
  description: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  formula: string;
  formulaNote: string;
  explanation: string[];
  example: {
    scenario: string;
    inputs: string[];
    steps: string[];
    result: string;
  };
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

type BaseToolDefinition = Omit<ToolDefinition, keyof ToolManagementMeta>;

const BASE_TOOLS: BaseToolDefinition[] = [
  {
    id: 'shipping-cost',
    slug: 'shipping-cost-calculator',
    name: 'Shipping Cost Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: true,
    icon: 'Calculator',
    description:
      'Calculate estimated shipping costs using origin, destination, shipment weight, dimensions, shipping method, and your entered carrier rate.',
    intro:
      'Estimate total parcel or freight shipping charges by comparing actual weight against volumetric weight and applying your carrier rate, fuel surcharge, and handling fee.',
    seoTitle: 'Shipping Cost Calculator – Free Online Shipping Estimate Tool | RajShippingBox',
    seoDescription:
      'Calculate estimated shipping costs from weight, package dimensions, shipping method, and carrier rate. Free browser-based shipping cost calculator by RajShippingBox.',
    formula: 'Estimated Cost = (Chargeable Weight × Rate per Unit) + Handling Fee + Fuel Surcharge',
    formulaNote:
      'Chargeable Weight is the greater of Actual Weight and Volumetric Weight ((L × W × H) ÷ Divisor).',
    explanation: [
      'Carriers price most commercial shipments on chargeable weight rather than scale weight alone. A large lightweight carton occupies valuable vehicle or aircraft space, so its volumetric weight often determines the billed weight.',
      'Enter your shipment origin, destination, physical weight, box dimensions, preferred shipping method, and your known or quoted carrier rate per kilogram (or pound). Add any fuel surcharge percentage or flat handling fee to build an itemized estimate.',
    ],
    example: {
      scenario: 'Domestic air parcel from Mumbai to Bengaluru using a quoted rate of $4.50/kg and 10% fuel surcharge.',
      inputs: ['Actual Weight: 6 kg', 'Dimensions: 50 × 40 × 30 cm', 'Divisor: 5000', 'Rate: $4.50/kg', 'Fuel Surcharge: 10%'],
      steps: [
        'Volumetric Weight = (50 × 40 × 30) ÷ 5000 = 12.00 kg',
        'Chargeable Weight = max(6 kg, 12 kg) = 12.00 kg',
        'Base Cost = 12 × $4.50 = $54.00',
        'Fuel Surcharge (10%) = $5.40',
      ],
      result: 'Total Estimated Shipping Cost: $59.40 (billed on volumetric weight)',
    },
    faqs: [
      {
        question: 'Does this tool pull live courier tariff rates?',
        answer:
          'No. Live courier prices vary by account contract, pickup postal code, and carrier surcharges. You enter your quoted or expected per-unit rate to produce an accurate, transparent cost estimate.',
      },
      {
        question: 'Why did my shipping cost increase when my box was light?',
        answer:
          'When volumetric weight exceeds actual scale weight, carriers bill based on volumetric (dimensional) weight to account for cargo space.',
      },
      {
        question: 'Which volumetric divisor should I select?',
        answer:
          'Express couriers commonly use 5000 (cm³/kg), standard air freight frequently uses 6000, and some domestic road carriers use 4000. Confirm the divisor in your carrier rate card.',
      },
    ],
    relatedSlugs: [
      'international-shipping-cost-calculator',
      'volumetric-weight-calculator',
      'chargeable-weight-calculator',
      'shipping-profit-calculator',
    ],
  },
  {
    id: 'international-shipping-cost',
    slug: 'international-shipping-cost-calculator',
    name: 'International Shipping Cost Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: true,
    icon: 'Globe',
    description:
      'Estimate cross-border shipping costs using origin, destination country, package weight, dimensions, shipping method, and entered tariff rates.',
    intro:
      'Plan international export or import shipments by combining chargeable weight, international freight rate, transit insurance, and destination clearance handling fees.',
    seoTitle: 'International Shipping Cost Calculator – Cross-Border Freight Estimator | RajShippingBox',
    seoDescription:
      'Estimate international shipping costs by destination country, package weight, dimensions, shipping method, insurance, and customs handling fees.',
    formula: 'Total Estimate = Base International Freight + Fuel Surcharge + Insurance + Export/Customs Handling',
    formulaNote:
      'Insurance is calculated on declared cargo value when enabled; actual destination duties and taxes are assessed separately by local customs authorities.',
    explanation: [
      'Cross-border shipments involve multiple cost components beyond base carriage: chargeable weight pricing, international fuel adjustments, cargo insurance, and export/import documentation handling.',
      'Select your origin and destination countries, choose between Air Express, Air Freight, Sea LCL, or International Postal service, and enter the rate quoted by your forwarder or courier.',
    ],
    example: {
      scenario: 'Export carton from India to United Kingdom via Air Express at $8.20/kg.',
      inputs: ['Actual Weight: 10 kg', 'Dimensions: 45 × 35 × 30 cm', 'Rate: $8.20/kg', 'Declared Value: $600 (1.5% insurance)', 'Clearance Handling: $25'],
      steps: [
        'Volumetric Weight = (45 × 35 × 30) ÷ 5000 = 9.45 kg',
        'Chargeable Weight = max(10 kg, 9.45 kg) = 10.00 kg',
        'Base Freight = 10 × $8.20 = $82.00',
        'Insurance = $600 × 1.5% = $9.00; Handling = $25.00',
      ],
      result: 'Total Estimated International Cost: $116.00 (excluding destination customs duty/VAT)',
    },
    faqs: [
      {
        question: 'Are destination customs duties included in this calculation?',
        answer:
          'No. Customs duties and import VAT/GST depend on destination HS tariff codes and trade agreements. Use our Import Duty Calculator to estimate landed duty and taxes separately.',
      },
      {
        question: 'When should I choose Sea LCL over Air Express?',
        answer:
          'Air Express is generally preferred for urgent parcels under 50–100 kg, whereas Sea LCL becomes substantially more economical per kilogram for heavier or higher-volume shipments where longer transit times are acceptable.',
      },
      {
        question: 'Why does the calculator ask for declared value?',
        answer:
          'Optional transit insurance is usually calculated as a percentage of the shipment’s declared commercial value.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'import-duty-calculator',
      'customs-duty-calculator',
      'freight-cost-calculator',
    ],
  },
  {
    id: 'courier-rate',
    slug: 'courier-rate-calculator',
    name: 'Courier Rate Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'Truck',
    description:
      'Calculate parcel courier charges using actual weight, box dimensions, route distance, base pickup fee, and user-entered courier rates.',
    intro:
      'Model door-to-door courier pricing with weight slabs, volumetric checks, distance surcharges, and fixed base fees.',
    seoTitle: 'Courier Rate Calculator – Estimate Parcel Delivery Charges | RajShippingBox',
    seoDescription:
      'Calculate courier shipping rates using weight, dimensions, distance, base fee, and per-kg or per-km courier charges.',
    formula: 'Courier Charge = Base Fee + (Chargeable Weight × Rate per Weight) + (Distance × Rate per Distance)',
    formulaNote:
      'If your courier prices purely by weight zone without a per-km charge, leave the per-distance rate at 0.',
    explanation: [
      'Local, regional, and national couriers combine a fixed base pickup/delivery fee with a per-kilogram (or per-pound) rate and, for dedicated or regional road couriers, an optional distance component.',
      'This calculator computes chargeable weight automatically and breaks down every charge line clearly so businesses and shippers can verify courier invoices or quote clients accurately.',
    ],
    example: {
      scenario: 'Regional courier dispatch over 280 km with $3.00 base fee, $1.40/kg rate, and $0.05/km distance fee.',
      inputs: ['Actual Weight: 8 kg', 'Dimensions: 40 × 30 × 25 cm (Divisor 5000)', 'Distance: 280 km', 'Base Fee: $3.00'],
      steps: [
        'Volumetric Weight = (40 × 30 × 25) ÷ 5000 = 6.00 kg',
        'Chargeable Weight = 8.00 kg (Actual)',
        'Weight Charge = 8 × $1.40 = $11.20; Distance Charge = 280 × $0.05 = $14.00',
      ],
      result: 'Estimated Courier Total: $28.20',
    },
    faqs: [
      {
        question: 'Can I use this for e-commerce parcel billing?',
        answer:
          'Yes. Enter your contract base rate and additional weight rate to audit parcel shipping costs across box sizes.',
      },
      {
        question: 'What if my courier rounds weight up to the next whole kilogram?',
        answer:
          'Toggle the "Round chargeable weight up" option in the calculator to match carriers that bill in whole-unit increments.',
      },
      {
        question: 'Does it include remote area or COD surcharges?',
        answer:
          'You can include COD, residential, or remote area surcharges inside the Optional Additional Fee field.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'distance-calculator-for-shipping',
      'chargeable-weight-calculator',
      'shipping-profit-calculator',
    ],
  },
  {
    id: 'volumetric-weight',
    slug: 'volumetric-weight-calculator',
    name: 'Volumetric Weight Calculator',
    category: 'weight-calculators',
    categoryTag: 'WEIGHT',
    featured: true,
    icon: 'Box',
    description:
      'Calculate volumetric (dimensional) weight from length, width, and height divided by your selected or custom carrier divisor.',
    intro:
      'Find the dimensional weight of one or multiple cartons in kilograms and pounds using standard courier, air freight, or custom volumetric divisors.',
    seoTitle: 'Volumetric Weight Calculator (DIM Weight) – Free Online Tool | RajShippingBox',
    seoDescription:
      'Calculate volumetric weight using L × W × H divided by 5000, 6000, 4000, 139, 166, or any custom divisor. Supports cm, m, mm, and inches.',
    formula: 'Volumetric Weight (kg) = (Length × Width × Height in cm) ÷ Volumetric Divisor',
    formulaNote:
      'When using inches and imperial divisors (139 or 166), Dimensional Weight (lb) = (L × W × H in in³) ÷ Divisor.',
    explanation: [
      'Volumetric weight—also called dimensional (DIM) weight—converts a package’s physical volume into an equivalent weight figure. Airlines and parcel networks use it because cargo holds fill up by space before hitting maximum lift capacity.',
      'Select your measurement unit (cm, mm, m, or inches), enter package quantity, and pick a preset divisor such as 5000 (international express), 6000 (standard air freight), 4000 (road courier), or enter a custom divisor from your carrier agreement.',
    ],
    example: {
      scenario: 'Three identical cartons measuring 60 × 40 × 35 cm shipped via international express (divisor 5000).',
      inputs: ['Length: 60 cm', 'Width: 40 cm', 'Height: 35 cm', 'Divisor: 5000', 'Quantity: 3 boxes'],
      steps: [
        'Single Box Volume = 60 × 40 × 35 = 84,000 cm³',
        'Single Box Volumetric Weight = 84,000 ÷ 5000 = 16.80 kg',
        'Total Volumetric Weight (3 boxes) = 16.80 × 3 = 50.40 kg',
      ],
      result: '50.40 kg total volumetric weight (111.11 lb)',
    },
    faqs: [
      {
        question: 'What is the difference between divisor 5000 and 6000?',
        answer:
          'A divisor of 5000 produces a 20% higher volumetric weight than 6000 for the same box size. Express couriers typically apply 5000, while IATA standard air freight commonly uses 6000.',
      },
      {
        question: 'Should I measure the inside or outside of the shipping box?',
        answer:
          'Always measure the outermost external dimensions of the sealed carton, including any bulging sides, as automated carrier dimensioners scan the exterior.',
      },
      {
        question: 'How can I lower my volumetric weight?',
        answer:
          'Use snug right-sized cartons, eliminate void space, pack items flat where safe, or consolidate multiple small products into one compact master carton.',
      },
    ],
    relatedSlugs: [
      'chargeable-weight-calculator',
      'cbm-calculator',
      'packaging-size-calculator',
      'shipping-cost-calculator',
    ],
  },
  {
    id: 'chargeable-weight',
    slug: 'chargeable-weight-calculator',
    name: 'Chargeable Weight Calculator',
    category: 'weight-calculators',
    categoryTag: 'WEIGHT',
    featured: false,
    icon: 'Scale',
    description:
      'Compare actual gross weight against volumetric weight and determine the higher chargeable weight used for freight and courier billing.',
    intro:
      'Instantly see whether your shipment will be billed by actual scale weight or volumetric weight across single or multi-piece consignments.',
    seoTitle: 'Chargeable Weight Calculator – Actual vs Volumetric Weight | RajShippingBox',
    seoDescription:
      'Compare actual weight and volumetric weight to calculate carrier chargeable weight for air freight, courier, and parcel shipping.',
    formula: 'Chargeable Weight = max(Total Actual Weight, Total Volumetric Weight)',
    formulaNote:
      'Carriers may round chargeable weight up to the next 0.5 kg or 1.0 kg increment depending on service rules.',
    explanation: [
      'Chargeable weight is the final weight value a carrier multiplies by its tariff rate. It is always whichever is higher: the actual gross weight on the scale or the volumetric weight derived from box dimensions.',
      'By checking chargeable weight before booking, shippers can spot oversized boxes early and re-pack bulky items to prevent unexpected billing adjustments.',
    ],
    example: {
      scenario: 'Two cartons weighing 7.5 kg each, measuring 50 × 40 × 30 cm each, shipped with divisor 5000.',
      inputs: ['Actual Weight per Box: 7.5 kg (15 kg total)', 'Dimensions: 50 × 40 × 30 cm', 'Quantity: 2', 'Divisor: 5000'],
      steps: [
        'Volumetric Weight per Box = (50 × 40 × 30) ÷ 5000 = 12.00 kg',
        'Total Volumetric Weight = 24.00 kg',
        'Compare: 24.00 kg (Volumetric) > 15.00 kg (Actual)',
      ],
      result: 'Chargeable Weight: 24.00 kg (Billed by Volumetric Weight)',
    },
    faqs: [
      {
        question: 'Does ocean LCL freight use chargeable weight?',
        answer:
          'Ocean LCL uses a similar principle called W/M (Weight or Measure), comparing 1 metric tonne (1,000 kg) against 1 cubic metre (1 CBM) and charging whichever yields more revenue tons.',
      },
      {
        question: 'Should actual weight include the cardboard box and pallet?',
        answer:
          'Yes. Gross weight includes the product, inner cushioning, outer shipping carton, strapping, and pallet if palletized.',
      },
      {
        question: 'What does a 0.5 kg billing increment mean?',
        answer:
          'Many express carriers round any fractional chargeable weight up to the next half kilogram—for example, 12.15 kg becomes 12.50 kg.',
      },
    ],
    relatedSlugs: [
      'volumetric-weight-calculator',
      'shipping-cost-calculator',
      'freight-cost-calculator',
      'cargo-weight-converter',
    ],
  },
  {
    id: 'freight-cost',
    slug: 'freight-cost-calculator',
    name: 'Freight Cost Calculator',
    category: 'freight-tools',
    categoryTag: 'FREIGHT',
    featured: false,
    icon: 'Ship',
    description:
      'Estimate commercial freight charges for Sea LCL, Sea FCL, Air Freight, or Road Transport based on shipment weight, CBM volume, and entered rates.',
    intro:
      'Calculate Weight/Measure (W/M) sea freight, air freight chargeable weight charges, or full-load freight estimates with origin/destination port fees and fuel surcharges.',
    seoTitle: 'Freight Cost Calculator – Ocean, Air & Road Freight Estimator | RajShippingBox',
    seoDescription:
      'Estimate sea LCL, sea FCL, air freight, and road transport costs using shipment weight, CBM volume, freight rate, and terminal fees.',
    formula: 'Freight Total = (Billable Units × Freight Rate) + Origin/Destination Fees + Fuel Surcharge',
    formulaNote:
      'For Sea LCL, Billable Revenue Tons (W/M) = max(Volume in CBM, Weight in Metric Tonnes). For Air Freight, 1 CBM = 166.67 kg standard ratio.',
    explanation: [
      'Commercial freight forwarders quote cargo differently depending on transport mode. Less-than-Container-Load (LCL) sea freight is priced per Revenue Ton (W/M), Air Freight is priced per chargeable kilogram (1 CBM ≈ 166.67 kg), and FCL/Road FTL uses a per-container or per-truck base rate.',
      'Choose your freight mode, enter shipment weight and total volume in CBM, input your quoted base freight rate and terminal/documentation fees to compute an itemized commercial estimate.',
    ],
    example: {
      scenario: 'Sea LCL shipment of 3.6 CBM weighing 1,800 kg (1.8 MT) quoted at $85 per W/M plus $190 terminal fees.',
      inputs: ['Mode: Sea LCL', 'Volume: 3.6 CBM', 'Weight: 1,800 kg (1.8 MT)', 'Rate: $85 / W/M', 'Terminal & Doc Fees: $190'],
      steps: [
        'Compare Volume (3.6 CBM) vs Weight (1.8 MT)',
        'Billable W/M = 3.60 Revenue Tons (Volume basis)',
        'Base Ocean Freight = 3.60 × $85 = $306.00',
        'Add Origin/Destination Fees = $306.00 + $190.00',
      ],
      result: 'Estimated Freight Cost: $496.00',
    },
    faqs: [
      {
        question: 'What does W/M mean on a sea freight quote?',
        answer:
          'W/M stands for Weight or Measure. Carriers compare 1,000 kg (1 metric tonne) against 1 cubic metre (1 CBM) and bill the higher figure as Revenue Tons.',
      },
      {
        question: 'Does this tool include live ocean container spot rates?',
        answer:
          'No. Spot freight rates fluctuate weekly by trade lane and season. Enter the freight rate from your forwarder quote for accurate cost modeling.',
      },
      {
        question: 'What additional charges are common in commercial freight?',
        answer:
          'Common extras include Terminal Handling Charges (THC), Bill of Lading or Air Waybill fees, Bunker Adjustment Factor (BAF), and customs brokerage.',
      },
    ],
    relatedSlugs: [
      'cbm-calculator',
      'container-loading-calculator',
      'international-shipping-cost-calculator',
      'import-duty-calculator',
    ],
  },
  {
    id: 'container-loading',
    slug: 'container-loading-calculator',
    name: 'Container Loading Calculator',
    category: 'freight-tools',
    categoryTag: 'FREIGHT',
    featured: false,
    icon: 'Container',
    description:
      'Estimate how many uniform cartons fit inside a 20ft, 40ft, 40ft High Cube, or custom shipping container with volume and payload checks.',
    intro:
      'Calculate theoretical maximum carton fit inside standard ISO ocean containers while checking volume utilization and maximum gross payload limits.',
    seoTitle: 'Container Loading Calculator – 20ft, 40ft & 40ft HC Cargo Fit | RajShippingBox',
    seoDescription:
      'Estimate how many boxes fit in a 20ft, 40ft, or 40ft High Cube shipping container based on internal container and carton dimensions plus payload weight.',
    formula: 'Grid Fit Count = floor(L_container ÷ l_box) × floor(W_container ÷ w_box) × floor(H_container ÷ h_box)',
    formulaNote:
      'Tested across valid orientations (upright-only or all 6 orthogonal rotations) and capped by container maximum payload weight when box weight is provided.',
    explanation: [
      'Estimating container fit prevents over-ordering or under-utilizing ocean containers. Standard internal container dimensions are slightly smaller than exterior dimensions due to corrugated steel walls and door frame clearance.',
      'Select a 20ft Standard, 40ft Standard, 40ft High Cube, or Custom container, enter your outer carton dimensions and optional box weight. The calculator checks geometric fit and flags if weight limits restrict loading before volume fills up.',
      'Important: Real-world container stuffing also depends on carton orientation rules ("This Side Up"), pallet dimensions, dunnage/airbags, axle weight distribution, door frame clearance, and workplace safety restrictions.',
    ],
    example: {
      scenario: 'Loading 50 × 40 × 35 cm cartons (12 kg each) upright into a 20ft Standard Container (589 × 235 × 239 cm).',
      inputs: ['Container: 20ft Standard (589 × 235 × 239 cm, 28,200 kg max payload)', 'Box: 50 × 40 × 35 cm', 'Box Weight: 12 kg', 'Keep Upright: Yes'],
      steps: [
        'Orientation A: floor(589/50)=11 × floor(235/40)=5 × floor(239/35)=6 = 330 boxes',
        'Orientation B (rotated 90° on floor): floor(589/40)=14 × floor(235/50)=4 × floor(239/35)=6 = 336 boxes',
        'Total Cargo Weight = 336 × 12 kg = 4,032 kg (well within 28,200 kg payload)',
      ],
      result: 'Up to 336 cartons (geometric estimate; ~71.1% internal volume utilization)',
    },
    faqs: [
      {
        question: 'Why does real container loading fit slightly fewer cartons than the math estimate?',
        answer:
          'Real loading must account for pallets, shrink wrap, slight cardboard bulging, door aperture height (which is ~10 cm shorter than interior roof height), lashing dunnage, and safe weight balance.',
      },
      {
        question: 'Can heavy cargo hit the payload limit before filling the container?',
        answer:
          'Yes. Dense goods like tiles, machinery, or liquids often reach maximum container payload (~28,200 kg for a 20ft container) while the container is still half-empty by volume.',
      },
      {
        question: 'What is the main advantage of a 40ft High Cube container?',
        answer:
          'A 40ft High Cube provides about 30 cm (1 foot) of extra internal height compared to a 40ft Standard container, ideal for lightweight bulky cartons.',
      },
    ],
    relatedSlugs: [
      'cbm-calculator',
      'freight-cost-calculator',
      'packaging-size-calculator',
      'cargo-weight-converter',
    ],
  },
  {
    id: 'cbm',
    slug: 'cbm-calculator',
    name: 'CBM Calculator',
    category: 'freight-tools',
    categoryTag: 'FREIGHT',
    featured: true,
    icon: 'Boxes',
    description:
      'Calculate total Cubic Metres (CBM), cubic feet (CFT), and container space share from carton dimensions in cm, m, mm, or inches.',
    intro:
      'Measure single or multi-item shipment volume in cubic metres (m³) and cubic feet (ft³) with instant 20ft, 40ft, and 40ft HC container utilization reference.',
    seoTitle: 'CBM Calculator – Cubic Meter Calculator for Shipping | RajShippingBox',
    seoDescription:
      'Free online CBM calculator for sea and air freight. Calculate cubic metres from length, width, and height in cm, m, mm, or inches for multiple cartons.',
    formula: 'CBM (m³) = (Length_m × Width_m × Height_m) × Quantity',
    formulaNote:
      'If dimensions are in centimetres: CBM = (L × W × H ÷ 1,000,000) × Quantity. 1 CBM = 35.3147 cubic feet (CFT).',
    explanation: [
      'Cubic Metre (CBM) is the universal measurement of cargo volume in international shipping. Freight forwarders use CBM to price Less-than-Container-Load (LCL) ocean shipments and to plan how much container space cargo requires.',
      'You can add multiple carton sizes in a single calculation to get the combined total CBM, cubic feet, air volumetric weight equivalent (166.67 kg/CBM), and approximate percentage share of standard 20ft and 40ft containers.',
    ],
    example: {
      scenario: 'Shipment containing 20 master cartons measuring 60 × 40 × 50 cm.',
      inputs: ['Length: 60 cm', 'Width: 40 cm', 'Height: 50 cm', 'Quantity: 20 cartons'],
      steps: [
        'Single Carton Volume = 0.60 m × 0.40 m × 0.50 m = 0.120 m³',
        'Total CBM = 0.120 × 20 = 2.400 CBM',
        'Equivalent Cubic Feet = 2.400 × 35.3147 = 84.76 CFT',
      ],
      result: 'Total Volume: 2.400 CBM (84.76 CFT)',
    },
    faqs: [
      {
        question: 'How many CBM fit in a 20ft and 40ft shipping container?',
        answer:
          'A 20ft container has about 33.2 CBM total internal capacity (~25–28 CBM usable), a 40ft Standard has about 67.7 CBM (~55–58 CBM usable), and a 40ft High Cube has about 76.3 CBM (~65–68 CBM usable).',
      },
      {
        question: 'How do I calculate CBM when dimensions are in inches?',
        answer:
          'Select "in" in the unit dropdown. The calculator multiplies inches by 0.0254 to convert accurately into metres before computing CBM.',
      },
      {
        question: 'Can I calculate CBM for mixed box sizes?',
        answer:
          'Yes. Click "Add Carton Row" to combine multiple different carton dimensions and quantities into one grand total CBM.',
      },
    ],
    relatedSlugs: [
      'container-loading-calculator',
      'freight-cost-calculator',
      'volumetric-weight-calculator',
      'packaging-size-calculator',
    ],
  },
  {
    id: 'cargo-weight-converter',
    slug: 'cargo-weight-converter',
    name: 'Cargo Weight Converter',
    category: 'weight-calculators',
    categoryTag: 'WEIGHT',
    featured: false,
    icon: 'ArrowLeftRight',
    description:
      'Convert shipping and freight weights accurately between kilograms (kg), grams (g), pounds (lb), ounces (oz), and metric tonnes (t).',
    intro:
      'Switch seamlessly between metric and imperial cargo weights for bills of lading, air waybills, commercial invoices, and customs declarations.',
    seoTitle: 'Cargo Weight Converter – Convert kg, g, lb & Metric Tonnes | RajShippingBox',
    seoDescription:
      'Instantly convert cargo weights between kilograms, grams, pounds, ounces, and metric tonnes for international shipping and freight documentation.',
    formula: '1 kg = 1,000 g = 2.20462262 lb = 0.001 metric tonnes (t)',
    formulaNote:
      'Metric tonne (1,000 kg) differs from US short ton (2,000 lb ≈ 907.185 kg). Both are shown clearly to avoid freight manifest confusion.',
    explanation: [
      'International trade constantly crosses metric and imperial documentation standards. Suppliers in Asia and Europe usually weigh cargo in kilograms and metric tonnes, whereas US domestic carriers often require pounds and ounces.',
      'Enter any cargo weight and select its source unit to display exact synchronized conversions across all shipping units simultaneously.',
    ],
    example: {
      scenario: 'Converting a pallet gross weight of 450 kg for a US domestic trucking bill of lading.',
      inputs: ['Value: 450', 'Unit: Kilograms (kg)'],
      steps: [
        'Pounds = 450 × 2.20462262 = 992.08 lb',
        'Metric Tonnes = 450 ÷ 1000 = 0.450 t',
        'Grams = 450 × 1000 = 450,000 g',
      ],
      result: '450 kg = 992.08 lb = 0.45 metric tonnes',
    },
    faqs: [
      {
        question: 'What is the difference between a metric tonne and a US short ton?',
        answer:
          'A metric tonne equals exactly 1,000 kg (2,204.62 lb). A US short ton equals 2,000 lb (907.185 kg). Always specify "MT" or "kg" on international freight documents.',
      },
      {
        question: 'How many decimal places should I use on customs forms?',
        answer:
          'Most shipping manifests and customs invoices round kilograms and pounds to two decimal places (e.g., 14.25 kg), while heavy freight in metric tonnes uses three decimals.',
      },
      {
        question: 'Does weight conversion change volumetric weight?',
        answer:
          'The physical mass is identical, just expressed in another unit. If comparing with dimensional weight, ensure both actual and volumetric weights use the same unit (both kg or both lb).',
      },
    ],
    relatedSlugs: [
      'chargeable-weight-calculator',
      'volumetric-weight-calculator',
      'freight-cost-calculator',
      'cbm-calculator',
    ],
  },
  {
    id: 'delivery-date-estimator',
    slug: 'delivery-date-estimator',
    name: 'Delivery Date Estimator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Calendar',
    description:
      'Estimate arrival dates using your dispatch date, user-selected transit days, weekend rules, and manually entered public holidays.',
    intro:
      'Project expected delivery dates accurately by excluding Sundays, Saturdays, or custom holiday dates when carriers do not deliver.',
    seoTitle: 'Delivery Date Estimator – Calculate Estimated Arrival Date | RajShippingBox',
    seoDescription:
      'Estimate shipment delivery dates from dispatch date and transit days while accounting for weekends and manually entered non-delivery holidays.',
    formula: 'Estimated Delivery Date = Dispatch Date + Transit Days (skipping selected non-delivery dates)',
    formulaNote:
      'This tool calculates calendar projections from your inputs; actual transit depends on carrier operations, weather, and customs clearance.',
    explanation: [
      'Carriers typically quote transit times in business days (for example, "5–7 business days") rather than calendar days. Weekends and public holidays at origin or destination can shift the actual arrival date by several days.',
      'Select your dispatch date, enter the transit days quoted by your carrier, toggle whether Saturdays or Sundays are non-delivery days, and optionally list specific holiday dates to skip.',
    ],
    example: {
      scenario: 'Parcel dispatched on a Thursday with 5 business-day transit (excluding Saturdays and Sundays).',
      inputs: ['Dispatch Date: Thursday', 'Transit Days: 5', 'Skip Saturday & Sunday: Enabled'],
      steps: [
        'Day 1: Friday',
        'Saturday & Sunday skipped',
        'Day 2: Monday, Day 3: Tuesday, Day 4: Wednesday, Day 5: Thursday',
      ],
      result: 'Estimated Delivery Date: Following Thursday (7 calendar days total)',
    },
    faqs: [
      {
        question: 'Does this guarantee when a carrier will deliver my parcel?',
        answer:
          'No. This is a date-planning calculator based on the transit days and non-delivery rules you enter. Always confirm service commitments directly with your carrier.',
      },
      {
        question: 'How do I account for national or regional holidays?',
        answer:
          'Add any holiday dates in the Custom Non-Delivery Dates field and the estimator will automatically skip those dates while counting transit days.',
      },
      {
        question: 'Does dispatch day count as Day 1?',
        answer:
          'In standard logistics planning, dispatch day is Day 0 and the next active transit day counts as Day 1.',
      },
    ],
    relatedSlugs: [
      'shipping-time-calculator',
      'distance-calculator-for-shipping',
      'tracking-number-organizer',
      'shipping-cost-calculator',
    ],
  },
  {
    id: 'shipping-time',
    slug: 'shipping-time-calculator',
    name: 'Shipping Time Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Clock',
    description:
      'Calculate exact transit duration in calendar days, weeks, hours, and working business days between dispatch date and delivery date.',
    intro:
      'Measure elapsed shipping transit times for carrier performance audits, SLA checks, and customer delivery expectations.',
    seoTitle: 'Shipping Time Calculator – Calculate Transit Days Between Dates | RajShippingBox',
    seoDescription:
      'Calculate total shipping transit days, business days, and weeks between dispatch date and expected or actual delivery date.',
    formula: 'Total Transit Days = Delivery Date − Dispatch Date',
    formulaNote:
      'Business days exclude Saturdays and Sundays (and any custom holiday dates you specify).',
    explanation: [
      'Comparing dispatch timestamps against expected or actual delivery dates helps e-commerce sellers and logistics teams evaluate carrier speed and verify whether shipments met promised transit windows.',
      'Choose the dispatch date and delivery date to see total calendar days, weeks and remaining days, approximate transit hours, and weekday business days.',
    ],
    example: {
      scenario: 'Shipment dispatched on May 4 and delivered on May 15.',
      inputs: ['Dispatch Date: May 4', 'Delivery Date: May 15'],
      steps: [
        'Total calendar difference = 11 days (1 week, 4 days)',
        'Weekend days inside window = 2 (Saturday & Sunday)',
        'Business transit days = 9 days',
      ],
      result: '11 calendar days (9 business days / 264 hours)',
    },
    faqs: [
      {
        question: 'What if the delivery date is before the dispatch date?',
        answer:
          'The calculator validates date order and prompts you to select a delivery date on or after the dispatch date.',
      },
      {
        question: 'Can I use this to audit international sea freight transit times?',
        answer:
          'Yes. Enter the vessel departure (ETD) as dispatch date and port arrival (ETA) as delivery date to measure full voyage duration in days and weeks.',
      },
      {
        question: 'Are time zones factored into date-only calculations?',
        answer:
          'Date inputs calculate whole calendar days without time-zone offsets. For cross-dateline air freight, actual clock hours may vary by local arrival time zone.',
      },
    ],
    relatedSlugs: [
      'delivery-date-estimator',
      'distance-calculator-for-shipping',
      'tracking-number-organizer',
      'international-shipping-cost-calculator',
    ],
  },
  {
    id: 'distance-calculator',
    slug: 'distance-calculator-for-shipping',
    name: 'Distance Calculator for Shipping',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'MapPin',
    description:
      'Calculate straight-line great-circle distance estimates between major global hubs or plan road transit time and fuel costs using manual route distance.',
    intro:
      'Estimate hub-to-hub air/nautical distances using great-circle math, or enter a known route distance to estimate transit time and distance-based freight charges.',
    seoTitle: 'Distance Calculator for Shipping – Route Distance & Transit Estimator | RajShippingBox',
    seoDescription:
      'Estimate shipping distances between major ports and logistics hubs or compute transit hours and fuel costs from a manual route distance.',
    formula: 'Great-Circle Distance (Haversine) = 2R × arcsin(√(sin²(Δφ/2) + cos φ₁ cos φ₂ sin²(Δλ/2)))',
    formulaNote:
      'Great-circle calculations represent straight-line geographic estimates—not live turn-by-turn road or sea lane routing. Connect a mapping/routing API for exact road mileage.',
    explanation: [
      'Real-world road, rail, and maritime shipping distances follow highways, canals, and sea lanes that are longer than straight-line geographic distance. Because no live third-party routing API is connected on this static client tool, we provide two transparent, honest calculation modes:',
      '1) Manual Route Distance Mode: Enter your known highway or sea lane distance (in km or miles) along with average vehicle speed and per-km rate to estimate transit hours and distance cost.',
      '2) Hub-to-Hub Estimate Mode: Select from major international ports and logistics cities (or enter latitude/longitude coordinates) to compute great-circle straight-line distance in km, miles, and nautical miles—clearly labeled as an estimate.',
    ],
    example: {
      scenario: 'Manual road haul of 640 km at an average highway speed of 55 km/h and freight rate of $1.25/km.',
      inputs: ['Mode: Manual Route Distance', 'Distance: 640 km', 'Average Speed: 55 km/h', 'Rate: $1.25/km'],
      steps: [
        'Distance in Miles = 640 × 0.621371 = 397.68 mi',
        'Estimated Driving Time = 640 ÷ 55 = 11.64 hours',
        'Estimated Distance Cost = 640 × $1.25 = $800.00',
      ],
      result: '640 km (397.68 mi) • ~11.6 hrs driving • $800.00 route charge',
    },
    faqs: [
      {
        question: 'Why does the Hub-to-Hub mode say "Straight-Line Estimate"?',
        answer:
          'Without a paid live turn-by-turn routing API, geographic coordinates calculate great-circle (as-the-crow-flies) distance. Actual road routes are typically 15–30% longer, and sea voyages must navigate around coastlines and canals.',
      },
      {
        question: 'Can a live mapping API be integrated into this page?',
        answer:
          'Yes. The tool is built with an integration-ready routing architecture and clearly displays an unavailable live-API notice until a routing provider key is configured.',
      },
      {
        question: 'What is a nautical mile in ocean shipping?',
        answer:
          'One nautical mile equals 1.852 kilometres (1.1508 statute miles) and is the standard distance unit used in marine navigation and vessel chartering.',
      },
    ],
    relatedSlugs: [
      'courier-rate-calculator',
      'shipping-time-calculator',
      'delivery-date-estimator',
      'freight-cost-calculator',
    ],
  },
  {
    id: 'customs-duty',
    slug: 'customs-duty-calculator',
    name: 'Customs Duty Calculator',
    category: 'customs-duty',
    categoryTag: 'CUSTOMS',
    featured: false,
    icon: 'Landmark',
    description:
      'Estimate customs duty charges from your user-entered customs value, optional freight/insurance basis, and applicable duty rate percentage.',
    intro:
      'Quickly calculate estimated customs duty payable on cross-border goods using your product’s declared customs value and HS tariff duty percentage.',
    seoTitle: 'Customs Duty Calculator – Estimate Customs Charges Online | RajShippingBox',
    seoDescription:
      'Calculate estimated customs duty using declared customs value and user-entered duty percentage. Includes clear valuation basis and regulatory notes.',
    formula: 'Estimated Customs Duty = Customs Valuation Basis × (Duty Rate % ÷ 100)',
    formulaNote:
      'Many countries calculate duty on CIF value (Cost + Insurance + Freight), while some (such as the US) generally assess duty on FOB value. Actual rates depend on HS code and destination law.',
    explanation: [
      'Customs duty is a tariff levied by a destination government when commercial or personal goods cross its border. Duty rates vary widely by country, Harmonized System (HS) product classification, country of origin, and bilateral trade agreements.',
      'Enter the declared customs value, choose whether to include freight and insurance in the valuation basis, and input the applicable duty percentage from your destination customs tariff schedule.',
    ],
    example: {
      scenario: 'Importing $2,000 worth of electronics accessories (CIF basis with $250 freight & $30 insurance) at an 8% duty rate.',
      inputs: ['Goods Value: $2,000', 'Freight: $250', 'Insurance: $30', 'Duty Rate: 8%'],
      steps: [
        'CIF Customs Value = $2,000 + $250 + $30 = $2,280.00',
        'Estimated Customs Duty = $2,280 × 8% = $182.40',
        'Total Value Including Duty = $2,280 + $182.40 = $2,462.40',
      ],
      result: 'Estimated Customs Duty: $182.40',
    },
    faqs: [
      {
        question: 'Does this calculator automatically look up HS code duty rates?',
        answer:
          'No. Official tariff schedules change frequently and depend on exact 8- to 10-digit HS classifications and origin certificates. Always verify the exact rate with your destination customs portal or licensed customs broker.',
      },
      {
        question: 'What is the difference between FOB and CIF customs valuation?',
        answer:
          'FOB values goods at the export port without international freight or insurance. CIF adds international freight and cargo insurance to the taxable customs value.',
      },
      {
        question: 'What is a de minimis threshold?',
        answer:
          'A de minimis threshold is a minimum shipment value below which a country exempts imports from customs duty and/or VAT. Thresholds differ significantly by country.',
      },
    ],
    relatedSlugs: [
      'import-duty-calculator',
      'international-shipping-cost-calculator',
      'freight-cost-calculator',
      'shipping-profit-calculator',
    ],
  },
  {
    id: 'import-duty',
    slug: 'import-duty-calculator',
    name: 'Import Duty Calculator',
    category: 'customs-duty',
    categoryTag: 'CUSTOMS',
    featured: false,
    icon: 'Receipt',
    description:
      'Calculate estimated import duty, import VAT/GST, brokerage fees, total landed cost, and per-unit landed cost from user-entered rates.',
    intro:
      'Model your complete cross-border landed cost by combining product invoice value, freight, insurance, customs duty, import tax (VAT/GST), and clearance fees.',
    seoTitle: 'Import Duty & Landed Cost Calculator – Free Online Tool | RajShippingBox',
    seoDescription:
      'Calculate estimated import duty, VAT/GST, customs fees, and total landed cost per shipment and per unit using your entered tariff rates.',
    formula: 'Total Landed Cost = CIF Value + Import Duty + Import VAT/GST + Brokerage & Clearance Fees',
    formulaNote:
      'Standard import VAT/GST is commonly calculated on (CIF Value + Import Duty). Toggle the tax base if your jurisdiction applies VAT on CIF alone.',
    explanation: [
      'Knowing only your supplier price is never enough to price imported merchandise profitably. Importers must calculate Total Landed Cost—every dollar spent to bring goods from the factory floor through customs into your local warehouse.',
      'Enter product value, international shipping, insurance, duty rate %, VAT/GST %, brokerage fees, and unit quantity to see both total landed cost and exact landed cost per unit.',
    ],
    example: {
      scenario: 'Importing 200 units worth $4,000 total with $500 freight, $50 insurance, 10% duty, 18% GST, and $120 brokerage.',
      inputs: ['Goods Value: $4,000', 'Freight: $500', 'Insurance: $50', 'Duty: 10%', 'VAT/GST: 18%', 'Brokerage: $120', 'Quantity: 200 units'],
      steps: [
        'CIF Value = $4,000 + $500 + $50 = $4,550.00',
        'Import Duty (10% of $4,550) = $455.00',
        'Import GST (18% of $4,550 + $455 = $5,005) = $900.90',
        'Total Landed Cost = $4,550 + $455 + $900.90 + $120 = $6,025.90',
      ],
      result: 'Total Landed Cost: $6,025.90 ($30.13 per unit)',
    },
    faqs: [
      {
        question: 'Why is import VAT/GST often charged on top of customs duty?',
        answer:
          'In most VAT and GST jurisdictions, import tax is legally levied on the duty-paid landed value (CIF + Customs Duty) rather than product cost alone.',
      },
      {
        question: 'Are anti-dumping or excise taxes included automatically?',
        answer:
          'No. Specialized excise taxes, countervailing duties, or inspection fees vary by commodity and country. You can add fixed inspection or brokerage charges in the Clearance/Other Fees input.',
      },
      {
        question: 'How does per-unit landed cost help importers?',
        answer:
          'Dividing total landed cost by total product units gives your true break-even unit cost so you can set healthy wholesale or retail margins.',
      },
    ],
    relatedSlugs: [
      'customs-duty-calculator',
      'international-shipping-cost-calculator',
      'shipping-profit-calculator',
      'freight-cost-calculator',
    ],
  },
  {
    id: 'packaging-size',
    slug: 'packaging-size-calculator',
    name: 'Packaging Size Calculator',
    category: 'weight-calculators',
    categoryTag: 'WEIGHT',
    featured: false,
    icon: 'Package',
    description:
      'Calculate recommended outer box dimensions, package volume, CBM, and volumetric weight from item dimensions and protective padding allowance.',
    intro:
      'Size shipping cartons accurately by adding cushioning padding and corrugated wall thickness around your product dimensions to avoid damage and excess dimensional weight.',
    seoTitle: 'Packaging Size Calculator – Box Dimension & Volume Tool | RajShippingBox',
    seoDescription:
      'Calculate outer shipping box dimensions, volume, CBM, and volumetric weight from item size, cushioning allowance, and box wall thickness.',
    formula: 'Outer Dimension = Item Dimension + (2 × Padding Allowance) + (2 × Box Wall Thickness)',
    formulaNote:
      'Adding padding on all six sides increases each axis (L, W, H) by twice the per-side cushion thickness.',
    explanation: [
      'Oversized cartons waste void fill and spike volumetric weight fees, while under-padded boxes lead to transit breakage and costly returns. Right-sizing your carton balances protection with carrier efficiency.',
      'Enter your item dimensions, how many units are stacked or lined up, desired foam/bubble-wrap cushioning per side, and corrugated cardboard wall thickness to calculate recommended inner and outer carton dimensions plus volumetric weight.',
    ],
    example: {
      scenario: 'Packing a 24 × 18 × 12 cm ceramic item with 2.5 cm bubble-wrap padding per side and 0.4 cm double-wall board.',
      inputs: ['Item: 24 × 18 × 12 cm', 'Padding per Side: 2.5 cm', 'Wall Thickness: 0.4 cm'],
      steps: [
        'Recommended Inner Box = 29.0 × 23.0 × 17.0 cm',
        'Recommended Outer Box = 29.8 × 23.8 × 17.8 cm',
        'Outer Volume = 12,624 cm³ (0.0126 CBM)',
        'Estimated Volumetric Weight (÷5000) = 2.52 kg',
      ],
      result: 'Recommended Outer Carton: 29.8 × 23.8 × 17.8 cm (2.52 kg vol. wt)',
    },
    faqs: [
      {
        question: 'How much protective padding should I allow for fragile items?',
        answer:
          'Standard non-fragile products generally need 1–2 cm per side, while fragile glass, ceramics, or electronics often use 3–5 cm of foam or bubble cushioning on every face.',
      },
      {
        question: 'How thick is standard corrugated shipping cardboard?',
        answer:
          'Single-wall C-flute cartons are typically ~0.4 cm (4 mm) thick, while heavy-duty double-wall BC-flute cartons are around 0.7 cm (7 mm) thick.',
      },
      {
        question: 'Does box size affect carrier rates?',
        answer:
          'Yes. Carriers measure the outer box dimensions to compute volumetric weight, so keeping external carton size compact directly lowers shipping expenses.',
      },
    ],
    relatedSlugs: [
      'volumetric-weight-calculator',
      'cbm-calculator',
      'container-loading-calculator',
      'shipping-label-generator',
    ],
  },
  {
    id: 'shipping-label-generator',
    slug: 'shipping-label-generator',
    name: 'Shipping Label Generator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Printer',
    description:
      'Generate a clean, printable shipping address label with sender, recipient, reference number, package details, and handling marks directly in your browser.',
    intro:
      'Create a structured 4×6-style printable shipping label for parcels and cartons with instant browser printing and zero server upload.',
    seoTitle: 'Shipping Label Generator – Free Printable Address Label Maker | RajShippingBox',
    seoDescription:
      'Create and print clean shipping labels with sender and recipient addresses, weight, reference ID, and fragile handling badges privately in your browser.',
    formula: 'Client-Side Printable 4×6 / A6 Label Layout (100% Local Rendering)',
    formulaNote:
      'Generates a custom address and dispatch label for internal/manual use. Prepaid carrier postage barcodes must be issued by your carrier or shipping platform.',
    explanation: [
      'Legible, well-structured address labels prevent misrouted deliveries and speed up warehouse dispatch. This tool formats your sender details, recipient address, weight, dimensions, reference number, and handling notices into a high-contrast monochrome layout ready for thermal or standard desktop printers.',
      'Privacy Notice: Every detail you type into the Shipping Label Generator stays strictly inside your local browser session. No addresses, phone numbers, or customer records are sent to any server or stored externally.',
    ],
    example: {
      scenario: 'Printing a clean dispatch address label for an order dispatched from Delhi to Pune.',
      inputs: ['Sender: Apex Trade Co., New Delhi', 'Recipient: Aarav Sharma, Pune 411001', 'Weight: 2.4 kg', 'Service: Express Parcel', 'Handling: Fragile / Keep Dry'],
      steps: [
        'Fill in Sender and Recipient address fields',
        'Verify live preview of the structured 4×6 monochrome label',
        'Click "Print Shipping Label" to open your browser print dialog',
      ],
      result: 'Print-ready high-contrast address label with visual reference barcode',
    },
    faqs: [
      {
        question: 'Does this label include paid carrier postage?',
        answer:
          'No. This creates a clean, printable address and package identification label. Official carrier postage labels and scannable carrier routing barcodes must be generated through your carrier account.',
      },
      {
        question: 'Is my customer address information saved or uploaded?',
        answer:
          'Never. Everything runs 100% locally in your browser memory and clears immediately when you click Reset or close the tab.',
      },
      {
        question: 'What paper size works best when printing?',
        answer:
          'The print stylesheet formats cleanly for 4×6 inch (100×150 mm) thermal shipping labels as well as standard A4 or US Letter paper cut to size.',
      },
    ],
    relatedSlugs: [
      'packaging-size-calculator',
      'tracking-number-organizer',
      'shipping-cost-calculator',
      'delivery-date-estimator',
    ],
  },
  {
    id: 'tracking-number-organizer',
    slug: 'tracking-number-organizer',
    name: 'Tracking Number Organizer',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'BookmarkCheck',
    description:
      'Save, search, filter, and organize your shipment tracking numbers, carriers, dates, and status notes privately inside your browser.',
    intro:
      'Keep all your inbound and outbound tracking numbers neatly organized in local browser storage with status filters, quick copy, and CSV export.',
    seoTitle: 'Tracking Number Organizer – Local Shipment Tracker Log | RajShippingBox',
    seoDescription:
      'Save and organize shipping tracking numbers, carrier names, statuses, and delivery notes locally in your browser with CSV export.',
    formula: 'Browser Local Storage Persistence (Private, Offline-Ready Shipment Log)',
    formulaNote:
      'This tool organizes your tracking records locally. It does not query live carrier tracking APIs unless an authorized tracking API is connected.',
    explanation: [
      'Managing dozens of courier AWB numbers, container references, and supplier tracking codes across emails and spreadsheets quickly becomes messy. The Tracking Number Organizer lets you log tracking numbers, carrier names, customer/item labels, dispatch dates, manual status tags, and notes in one clean dashboard.',
      'All records are stored strictly in your own browser’s localStorage so they remain available when you return—and you can export your entire list as a CSV spreadsheet anytime. Because no third-party carrier API is connected, update statuses manually or copy the tracking number to verify on your carrier’s official website.',
    ],
    example: {
      scenario: 'Organizing three weekly supplier and customer shipments locally.',
      inputs: ['Tracking #: AWB-90482133', 'Carrier: Blue Dart / DHL / FedEx', 'Description: Sample Packaging Boxes', 'Status: In Transit'],
      steps: [
        'Add each shipment’s tracking number, carrier, and note',
        'Filter by status (Pending, In Transit, Out for Delivery, Delivered, Held)',
        'Copy any tracking number with one click or export all records to CSV',
      ],
      result: 'Clean searchable local shipment register stored privately in your browser',
    },
    faqs: [
      {
        question: 'Does this tool fetch live real-time tracking updates from couriers?',
        answer:
          'No. Live tracking requires an authorized third-party carrier tracking API. This tool is a private local organizer for storing, searching, tagging, and exporting your tracking numbers.',
      },
      {
        question: 'Where are my tracking numbers stored?',
        answer:
          'They are saved exclusively in your browser’s localStorage on your device. Clearing browser site data will remove saved entries, so use Export CSV to keep a backup.',
      },
      {
        question: 'Can I edit the status of a saved shipment later?',
        answer:
          'Yes. You can update the status dropdown directly on any saved entry or delete completed shipments at any time.',
      },
    ],
    relatedSlugs: [
      'delivery-date-estimator',
      'shipping-time-calculator',
      'shipping-label-generator',
      'shipping-profit-calculator',
    ],
  },
  {
    id: 'shipping-profit',
    slug: 'shipping-profit-calculator',
    name: 'Shipping Profit Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'TrendingUp',
    description:
      'Calculate shipping revenue, carrier expenses, packaging costs, fulfillment handling, and net shipping profit or loss per order and across bulk batches.',
    intro:
      'Track whether your shipping charges cover actual carrier rates, cartons, labels, tape, and fulfillment handling—or calculate your exact free-shipping subsidy.',
    seoTitle: 'Shipping Profit Calculator – Fulfillment Margin & Cost Analyzer | RajShippingBox',
    seoDescription:
      'Calculate shipping revenue, carrier costs, packaging expenses, and net shipping profit or loss per parcel and across monthly order volume.',
    formula: 'Net Shipping Profit = Shipping Revenue − (Carrier Cost + Packaging + Handling + Insurance/Other)',
    formulaNote:
      'Shipping Profit Margin % = (Net Shipping Profit ÷ Shipping Revenue) × 100 when shipping revenue is greater than zero.',
    explanation: [
      'Many e-commerce stores lose money silently on shipping by charging a flat shipping rate without accounting for corrugated cartons, bubble wrap, thermal labels, pick-and-pack labor, and carrier surcharges.',
      'Enter what you charge customers for shipping (or enter 0 for Free Shipping), then input your carrier postage cost, packaging supplies, handling labor, and monthly order count to reveal exact profit/loss and break-even shipping price.',
    ],
    example: {
      scenario: 'E-commerce store charging $9.50 shipping across 150 monthly orders.',
      inputs: ['Shipping Charged: $9.50', 'Carrier Postage: $6.80', 'Packaging Box & Tape: $1.10', 'Handling/Insurance: $0.60', 'Orders: 150'],
      steps: [
        'Total Cost per Shipment = $6.80 + $1.10 + $0.60 = $8.50',
        'Net Profit per Shipment = $9.50 − $8.50 = +$1.00 (10.53% margin)',
        'Batch Total (150 orders) = $1,425 revenue − $1,275 expenses = +$150.00 net profit',
      ],
      result: '+$1.00 net profit per order (+$150.00 across 150 orders)',
    },
    faqs: [
      {
        question: 'Can I use this if my store offers Free Shipping?',
        answer:
          'Yes. Set Shipping Revenue to 0 to calculate your exact per-order and monthly shipping subsidy—the amount you need to build into your product retail price.',
      },
      {
        question: 'What expenses belong under packaging cost?',
        answer:
          'Include outer shipping box or poly mailer, void fill, bubble wrap, packing tape, shipping label stock, and printed inserts.',
      },
      {
        question: 'How do I calculate break-even shipping price?',
        answer:
          'Your break-even shipping price equals the sum of carrier cost, packaging, fulfillment handling, and any transit insurance per shipment.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'courier-rate-calculator',
      'packaging-size-calculator',
      'import-duty-calculator',
    ],
  },
];

const BASE_TOOL_META: Record<string, ToolManagementMeta> = {
  'shipping-cost-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Shipping Cost', 'Parcel Calculators', 'Courier Tools', 'Logistics Planning'],
    transportModes: ['Road', 'Air', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets'],
    supportedUnits: ['kg', 'lb', 'cm', 'in'],
    supportsCurrency: true,
    keywords: ['shipping cost', 'postage', 'delivery charge', 'parcel rate', 'freight estimate', 'volumetric'],
    addedOrder: 1,
    dateAdded: '2026-12-10',
    howToUse: [
      'Choose your currency and preferred measurement unit system (kg/cm or lb/in).',
      'Enter actual package weight, outer box dimensions, and your carrier’s volumetric divisor.',
      'Enter your quoted per-unit shipping rate, fuel surcharge percentage, and any flat handling fee.',
      'Click Calculate to view chargeable weight and an itemized cost estimate.',
    ],
    limitations: [
      'Uses your entered rate card values rather than live carrier API tariffs.',
      'Remote-area surcharges, residential fees, and taxes should be entered separately if billed.',
    ],
  },
  'international-shipping-cost-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['International Shipping', 'Shipping Cost', 'Freight Calculators', 'Courier Tools'],
    transportModes: ['Air', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['kg', 'lb', 'cm', 'in'],
    supportsCurrency: true,
    keywords: ['international shipping', 'export', 'import', 'cross border', 'air express', 'sea lcl', 'global shipping'],
    addedOrder: 2,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select origin/destination countries, shipping method, currency, and unit system.',
      'Enter actual gross weight, carton dimensions, and quoted international freight rate per unit.',
      'Optionally add declared value for transit insurance plus export/customs clearance handling fees.',
      'Click Calculate to inspect total estimated cross-border freight charges.',
    ],
    limitations: [
      'Does not pull live DHL/FedEx/UPS or forwarder spot rates automatically.',
      'Destination import duties and VAT/GST are excluded—use the Import Duty Calculator separately.',
    ],
  },
  'courier-rate-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Parcel Calculators', 'Shipping Cost', 'Delivery Planning'],
    transportModes: ['Road', 'Courier', 'Air'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes'],
    supportedUnits: ['kg', 'lb', 'cm', 'in', 'km', 'mi'],
    supportsCurrency: true,
    keywords: ['courier', 'parcel', 'weight slab', 'distance charge', 'base fee', 'door to door'],
    addedOrder: 3,
    dateAdded: '2026-12-10',
    howToUse: [
      'Enter actual parcel weight, outer dimensions, and carrier volumetric divisor.',
      'Add route distance if your courier charges per km/mile; otherwise leave distance rate at 0.',
      'Fill in your base pickup fee, per-weight rate, and optional rounding/surcharge fields.',
      'Click Calculate to inspect the full courier billing breakdown.',
    ],
    limitations: [
      'Designed for transparent modeling using your own courier contract figures.',
      'Does not validate pincode serviceability or live COD eligibility.',
    ],
  },
  'volumetric-weight-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Package Weight', 'Parcel Calculators', 'Courier Tools', 'Freight Calculators'],
    transportModes: ['Air', 'Road', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['cm', 'mm', 'm', 'in', 'kg', 'lb'],
    supportsCurrency: false,
    keywords: ['volumetric weight', 'dimensional weight', 'dim weight', 'divisor 5000', 'divisor 6000', 'divisor 139', 'lwh'],
    addedOrder: 4,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select dimension unit (cm, mm, m, or in) and choose a standard or custom volumetric divisor.',
      'Enter outer box Length, Width, Height, and carton quantity.',
      'Click Calculate to view volumetric/dimensional weight in both kilograms and pounds.',
    ],
    limitations: [
      'Carriers apply different divisors (e.g., 4000, 5000, 6000, 139, 166) depending on contract and mode.',
      'Automated carrier dimensioners may round sides upward before calculating billed volume.',
    ],
  },
  'chargeable-weight-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Package Weight', 'Courier Tools', 'Freight Calculators', 'Shipping Cost'],
    transportModes: ['Air', 'Road', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['kg', 'lb', 'cm', 'in'],
    supportsCurrency: false,
    keywords: ['chargeable weight', 'billable weight', 'actual vs volumetric', 'dim weight comparison', 'gross weight'],
    addedOrder: 5,
    dateAdded: '2026-12-10',
    howToUse: [
      'Choose metric (kg/cm) or imperial (lb/in) units and your carrier’s divisor.',
      'Enter actual gross weight per carton, outer dimensions, quantity, and billing increment rounding.',
      'Click Calculate to see whether actual or volumetric weight governs your billed weight.',
    ],
    limitations: [
      'Air/courier chargeable weight formulas differ from ocean LCL W/M (1,000 kg vs. 1 CBM) billing.',
      'Confirm carrier-specific rounding increments (0.5 kg, 1.0 kg, or 1 lb) on your rate sheet.',
    ],
  },
  'freight-cost-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Freight Calculators', 'Cargo Tools', 'Shipping Cost', 'International Shipping'],
    transportModes: ['Sea', 'Air', 'Road', 'Rail', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['kg', 'MT', 'CBM', 'lb'],
    supportsCurrency: true,
    keywords: ['freight', 'sea freight', 'ocean freight', 'lcl', 'fcl', 'air cargo', 'w/m', 'revenue ton'],
    addedOrder: 6,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select freight mode (Sea LCL, Sea FCL, Air Freight, or Road Transport) and currency.',
      'Enter total shipment weight, total volume in CBM, and quoted base freight rate.',
      'Add terminal/port handling fees, documentation fees, and fuel surcharge percentage.',
      'Click Calculate to inspect billable units (W/M or chargeable kg) and itemized total.',
    ],
    limitations: [
      'Spot container and air cargo rates fluctuate weekly; enter your forwarder’s quoted tariff.',
      'Excludes destination customs duty, demurrage, detention, and local delivery haulage.',
    ],
  },
  'container-loading-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Freight Calculators', 'Cargo Tools', 'Logistics Planning', 'Warehouse Tools'],
    transportModes: ['Sea', 'Rail', 'Multimodal'],
    toolType: 'Planners',
    packageTypes: ['Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['cm', 'in', 'kg', 'CBM'],
    supportsCurrency: false,
    keywords: ['container loading', '20ft', '40ft', '40ft high cube', 'stuffing', 'how many boxes fit', 'payload'],
    addedOrder: 7,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select container size (20ft Standard, 40ft Standard, 40ft High Cube, or Custom).',
      'Enter outer carton dimensions, optional box weight, and whether cartons must remain upright.',
      'Click Calculate to inspect geometric maximum box count, volume utilization, and payload check.',
    ],
    limitations: [
      'Theoretical uniform-box grid estimate; real loading requires allowance for pallets, dunnage, door clearance, and axle weight balance.',
      'Does not simulate mixed SKU box sizes in the same container.',
    ],
  },
  'cbm-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Freight Calculators', 'Cargo Tools', 'Package Weight', 'International Shipping'],
    transportModes: ['Sea', 'Air', 'Road', 'Rail', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['cm', 'mm', 'm', 'in', 'CBM', 'CFT'],
    supportsCurrency: false,
    keywords: ['cbm', 'cubic meter', 'cubic metre', 'cft', 'cubic feet', 'volume', 'lcl volume'],
    addedOrder: 8,
    dateAdded: '2026-12-10',
    howToUse: [
      'Choose your measurement unit (cm, mm, m, or in) for each carton row.',
      'Enter carton Length, Width, Height, and Quantity; click Add Carton Row for mixed sizes.',
      'Review combined CBM, cubic feet (CFT), air volumetric equivalent, and 20ft/40ft container share.',
    ],
    limitations: [
      'Usable container volume is typically 12%–20% lower than total internal geometric CBM due to stacking gaps.',
      'Assumes rectangular outer carton measurements without irregular protrusion.',
    ],
  },
  'cargo-weight-converter': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Package Weight', 'Cargo Tools', 'Parcel Calculators'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Converters',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['kg', 'g', 'lb', 'oz', 'MT', 'short ton'],
    supportsCurrency: false,
    keywords: ['weight converter', 'kg to lb', 'lb to kg', 'tonne', 'short ton', 'grams', 'ounces', 'cargo mass'],
    addedOrder: 9,
    dateAdded: '2026-12-10',
    howToUse: [
      'Enter any shipment or pallet weight value.',
      'Select the source unit (kg, g, lb, oz, metric tonne, or US short ton).',
      'Read synchronized exact conversions across all shipping weight units immediately.',
    ],
    limitations: [
      'Converts physical mass only; volumetric/dimensional weight depends on box dimensions and divisor.',
      'Always verify whether freight manifests require metric tonnes (1,000 kg) or US short tons (2,000 lb).',
    ],
  },
  'delivery-date-estimator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Delivery Planning', 'Logistics Planning', 'Courier Tools'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['days', 'calendar'],
    supportsCurrency: false,
    keywords: ['delivery date', 'arrival date', 'eta', 'business days', 'transit days', 'weekend skip', 'holiday'],
    addedOrder: 10,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select your dispatch date and enter the transit days quoted by your carrier.',
      'Toggle whether Saturdays and/or Sundays should be excluded from transit counting.',
      'Optionally enter custom public holiday dates (YYYY-MM-DD) to skip before viewing estimated arrival.',
    ],
    limitations: [
      'Provides calendar projections only—never guarantees carrier delivery SLAs or customs release speed.',
      'Local public holidays are entered manually rather than fetched from a holiday API.',
    ],
  },
  'shipping-time-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Delivery Planning', 'Logistics Planning', 'Courier Tools'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['days', 'weeks', 'hours'],
    supportsCurrency: false,
    keywords: ['shipping time', 'transit duration', 'days between dates', 'sla check', 'business days'],
    addedOrder: 11,
    dateAdded: '2026-12-10',
    howToUse: [
      'Choose your shipment dispatch date (or vessel ETD).',
      'Choose your expected or actual delivery date (or vessel ETA).',
      'View total calendar days, weeks, approximate hours, and weekday business days.',
    ],
    limitations: [
      'Date-only calculation does not account for time-zone clock differences or dispatch cutoff hours.',
      'Does not automatically exclude country-specific national holidays unless entered separately.',
    ],
  },
  'distance-calculator-for-shipping': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Transportation Tools', 'Delivery Planning', 'Logistics Planning', 'Freight Calculators'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['km', 'mi', 'nm'],
    supportsCurrency: true,
    keywords: ['distance', 'route distance', 'nautical miles', 'port distance', 'haversine', 'transit hours', 'hub to hub'],
    addedOrder: 12,
    dateAdded: '2026-12-10',
    howToUse: [
      'Use Manual Route Mode to enter a known road/sea distance, average speed, and per-distance rate.',
      'Or switch to Hub-to-Hub Estimate Mode to compute great-circle straight-line distance between major global ports/hubs.',
      'Review distances in km, miles, and nautical miles plus estimated driving time.',
    ],
    limitations: [
      'Hub-to-Hub mode calculates straight-line great-circle distance—not live turn-by-turn road or sea-lane routing.',
      'Highway routes are typically 15%–30% longer than straight-line estimates.',
    ],
  },
  'customs-duty-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Customs and Duties', 'International Shipping', 'Shipping Cost'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['currency', '%'],
    supportsCurrency: true,
    keywords: ['customs duty', 'tariff', 'hs code', 'cif', 'fob', 'border tax', 'duty estimate'],
    addedOrder: 13,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select your currency and enter the declared commercial value of your goods.',
      'Optionally add international freight and insurance if your destination assesses duty on CIF value.',
      'Enter the applicable duty rate percentage from your official customs tariff schedule.',
      'Click Calculate to estimate customs duty payable.',
    ],
    limitations: [
      'Does not look up live HS tariff codes, trade agreement exemptions, or de minimis thresholds.',
      'Always confirm final duty assessment with your destination customs authority or licensed broker.',
    ],
  },
  'import-duty-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Customs and Duties', 'International Shipping', 'Shipping Cost'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['currency', '%'],
    supportsCurrency: true,
    keywords: ['import duty', 'landed cost', 'vat', 'gst', 'brokerage', 'unit landed cost', 'import tax'],
    addedOrder: 14,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select currency and enter product invoice value, international freight, and cargo insurance.',
      'Enter your destination duty rate %, import VAT/GST %, brokerage/clearance fees, and unit quantity.',
      'Toggle tax basis (CIF + Duty or CIF only) and calculate total and per-unit landed cost.',
    ],
    limitations: [
      'Does not automatically apply excise, anti-dumping, or commodity-specific inspection charges.',
      'Actual import taxes depend on official customs valuation and HS classification.',
    ],
  },
  'packaging-size-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Package Weight', 'Warehouse Tools', 'Parcel Calculators'],
    transportModes: ['Road', 'Air', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes'],
    supportedUnits: ['cm', 'in', 'CBM', 'kg'],
    supportsCurrency: false,
    keywords: ['packaging', 'box size', 'outer carton', 'padding', 'bubble wrap', 'corrugated', 'right sizing'],
    addedOrder: 15,
    dateAdded: '2026-12-10',
    howToUse: [
      'Select cm or inches and enter the dimensions of the item(s) being packed.',
      'Specify protective padding thickness per side and corrugated cardboard wall thickness.',
      'Click Calculate to get recommended inner and outer carton dimensions, CBM, and volumetric weight.',
    ],
    limitations: [
      'Assumes uniform rectangular items arranged in the chosen count without irregular shaping.',
      'Fragile glass or electronics may need extra drop-test engineered cushioning.',
    ],
  },
  'shipping-label-generator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Warehouse Tools', 'Parcel Calculators', 'Logistics Planning'],
    transportModes: ['Road', 'Air', 'Courier', 'Multimodal'],
    toolType: 'Generators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes'],
    supportedUnits: ['4x6 in', 'A6', 'Print'],
    supportsCurrency: false,
    keywords: ['shipping label', 'address label', 'printable label', '4x6 label', 'dispatch slip', 'fragile mark'],
    addedOrder: 16,
    dateAdded: '2026-12-10',
    howToUse: [
      'Enter sender and recipient addresses, phone numbers, package weight, and dispatch reference ID.',
      'Toggle handling notices (Fragile, Keep Dry, This Side Up) as required.',
      'Preview the clean monochrome layout and click Print Shipping Label.',
    ],
    limitations: [
      'Creates a clean custom address/dispatch label only—not paid carrier postage or official routing barcodes.',
      'Runs strictly in browser memory with zero cloud storage.',
    ],
  },
  'tracking-number-organizer': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Delivery Planning', 'Logistics Planning'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Trackers',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['CSV', 'localStorage'],
    supportsCurrency: false,
    keywords: ['tracking number', 'awb organizer', 'shipment log', 'csv export', 'parcel tracker list', 'manual tracking'],
    addedOrder: 17,
    dateAdded: '2026-12-10',
    howToUse: [
      'Add a tracking number, carrier name, description, dispatch date, status tag, and optional notes.',
      'Use search and status filters to locate inbound or outbound shipments quickly.',
      'Copy any tracking number with one click or export your complete log to CSV for backup.',
    ],
    limitations: [
      'Private local organizer only—does not connect to live courier APIs to pull real-time scan updates.',
      'Data is stored in your browser’s localStorage; clearing site data removes saved entries unless exported.',
    ],
  },
  'shipping-profit-calculator': {
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Shipping Cost', 'Logistics Planning', 'Courier Tools'],
    transportModes: ['Road', 'Air', 'Sea', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets'],
    supportedUnits: ['currency', '%', 'Orders'],
    supportsCurrency: true,
    keywords: ['shipping profit', 'margin', 'free shipping subsidy', 'break even shipping', 'ecommerce shipping'],
    addedOrder: 18,
    dateAdded: '2026-12-10',
    howToUse: [
      'Choose currency and enter shipping charged to the customer (use 0 for Free Shipping).',
      'Enter actual carrier postage, packaging supplies, handling labor, insurance, and order volume.',
      'Click Calculate to inspect per-order profit/loss, margin %, break-even price, and batch totals.',
    ],
    limitations: [
      'Analyzes shipping revenue vs. direct fulfillment expenses—excludes product COGS and marketing spend.',
      'Assumes uniform average shipping cost across the entered batch count.',
    ],
  },
};

export const TOOLS: ToolDefinition[] = [
  ...BASE_TOOLS.map((tool) => ({
    ...tool,
    ...BASE_TOOL_META[tool.slug],
  })),
  ...EXTRA_TOOLS,
  ...EXTRA_TOOLS_2,
];

export const PUBLISHED_TOOLS: ToolDefinition[] = TOOLS.filter(
  (tool) => tool.status === 'published',
);

export const TOOL_BY_SLUG: Record<string, ToolDefinition> = Object.fromEntries(
  PUBLISHED_TOOLS.map((tool) => [tool.slug, tool]),
);

export const TOOL_MAIN_CATEGORIES: Record<string, MainCategorySlug[]> = {
  // 1. Shipping Cost Calculators (6)
  'shipping-cost-calculator': ['shipping-cost-calculators', 'courier-parcel-tools'],
  'domestic-shipping-cost-calculator': ['shipping-cost-calculators', 'courier-parcel-tools'],
  'express-shipping-cost-calculator': ['shipping-cost-calculators', 'courier-parcel-tools', 'air-freight-tools'],
  'shipping-insurance-cost-calculator': ['shipping-cost-calculators', 'international-shipping-tools'],
  'shipping-cost-per-unit-calculator': ['shipping-cost-calculators', 'business-shipping-profit-tools'],
  'shipping-rate-comparison-calculator': ['shipping-cost-calculators', 'logistics-supply-chain-tools', 'business-shipping-profit-tools'],

  // 2. Freight Calculators (6) + Port/Sea & Air & Road
  'freight-cost-calculator': ['freight-calculators', 'port-sea-freight-tools', 'air-freight-tools'],
  'freight-rate-per-kg-calculator': ['freight-calculators', 'air-freight-tools'],
  'sea-freight-calculator': ['freight-calculators', 'port-sea-freight-tools'],
  'fcl-vs-lcl-comparison-calculator': ['freight-calculators', 'port-sea-freight-tools', 'cargo-container-tools'],
  'air-freight-calculator': ['freight-calculators', 'air-freight-tools'],
  'road-freight-calculator': ['freight-calculators', 'trucking-road-transport-tools'],

  // 3. Import & Export Tools
  'export-cost-calculator': ['import-export-tools', 'international-shipping-tools', 'customs-duties-calculators'],
  'import-duty-calculator': ['import-export-tools', 'customs-duties-calculators'],
  'incoterms-reference-helper': ['import-export-tools', 'international-shipping-tools', 'logistics-supply-chain-tools'],
  'shipping-documentation-checklist-generator': ['import-export-tools', 'international-shipping-tools', 'logistics-supply-chain-tools'],
  'currency-conversion-calculator': ['import-export-tools', 'international-shipping-tools', 'customs-duties-calculators'],

  // 4. Cargo & Container Tools
  'container-loading-calculator': ['cargo-container-tools', 'port-sea-freight-tools'],
  'container-utilization-calculator': ['cargo-container-tools', 'port-sea-freight-tools'],
  'pallet-load-calculator': ['cargo-container-tools', 'warehouse-inventory-tools'],
  'cbm-calculator': ['cargo-container-tools', 'package-volumetric-weight-tools', 'port-sea-freight-tools'],
  'cargo-weight-converter': ['cargo-container-tools', 'package-volumetric-weight-tools'],

  // 5. Courier & Parcel Tools
  'courier-rate-calculator': ['courier-parcel-tools', 'shipping-cost-calculators'],
  'shipping-label-generator': ['courier-parcel-tools', 'warehouse-inventory-tools'],
  'tracking-number-organizer': ['courier-parcel-tools', 'logistics-supply-chain-tools'],

  // 6. Package & Volumetric Weight Tools
  'volumetric-weight-calculator': ['package-volumetric-weight-tools', 'air-freight-tools'],
  'chargeable-weight-calculator': ['package-volumetric-weight-tools', 'air-freight-tools'],
  'packaging-size-calculator': ['package-volumetric-weight-tools', 'warehouse-inventory-tools'],
  'package-dimension-converter': ['package-volumetric-weight-tools'],

  // 7. Delivery Time & Distance Tools
  'delivery-date-estimator': ['delivery-time-distance-tools'],
  'shipping-time-calculator': ['delivery-time-distance-tools'],
  'distance-calculator-for-shipping': ['delivery-time-distance-tools', 'trucking-road-transport-tools'],
  'delivery-cost-per-km-calculator': ['delivery-time-distance-tools', 'trucking-road-transport-tools'],

  // 8. International Shipping Tools
  'international-shipping-cost-calculator': ['international-shipping-tools', 'shipping-cost-calculators'],

  // 9. Customs & Duties Calculators
  'customs-duty-calculator': ['customs-duties-calculators', 'import-export-tools'],

  // 10. Logistics & Supply Chain Tools
  'order-fulfillment-cost-calculator': ['logistics-supply-chain-tools', 'business-shipping-profit-tools', 'warehouse-inventory-tools'],
  'inventory-holding-cost-calculator': ['logistics-supply-chain-tools', 'warehouse-inventory-tools'],

  // 11. Warehouse & Inventory Tools
  'warehouse-storage-cost-calculator': ['warehouse-inventory-tools'],
  'warehouse-space-calculator': ['warehouse-inventory-tools'],
  'inventory-turnover-calculator': ['warehouse-inventory-tools', 'business-shipping-profit-tools'],

  // 12. Port & Sea Freight Tools
  'port-handling-cost-estimator': ['port-sea-freight-tools', 'import-export-tools'],

  // 13. Air Freight Tools
  'air-cargo-chargeable-weight-calculator': ['air-freight-tools', 'package-volumetric-weight-tools'],

  // 14. Trucking & Road Transport Tools
  'truck-load-capacity-calculator': ['trucking-road-transport-tools', 'cargo-container-tools'],
  'fuel-cost-for-delivery-calculator': ['trucking-road-transport-tools', 'delivery-time-distance-tools'],

  // 15. Business Shipping & Profit Tools
  'shipping-profit-calculator': ['business-shipping-profit-tools'],
  'shipping-markup-calculator': ['business-shipping-profit-tools'],
};

export function getMainCategoriesForTool(slug: string): MainCategorySlug[] {
  return TOOL_MAIN_CATEGORIES[slug] ?? [];
}

export function getToolsForMainCategory(slug: MainCategorySlug): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((tool) =>
    (TOOL_MAIN_CATEGORIES[tool.slug] ?? []).includes(slug),
  );
}

export function getCategoryToolCount(slug: MainCategorySlug): number {
  return getToolsForMainCategory(slug).length;
}

export function getCategoryKeywordsForTool(slug: string): string[] {
  const cats = TOOL_MAIN_CATEGORIES[slug] ?? [];
  return cats.flatMap((c) => {
    const cfg = MAIN_CATEGORY_BY_SLUG[c];
    return cfg ? [cfg.name, cfg.shortName, cfg.slug] : [];
  });
}

export const FEATURED_TOOLS: ToolDefinition[] = PUBLISHED_TOOLS.filter((t) => t.featured);

export const RECENT_TOOLS: ToolDefinition[] = [...PUBLISHED_TOOLS]
  .sort((a, b) => b.addedOrder - a.addedOrder)
  .slice(0, 8);
