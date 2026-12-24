import type { ToolDefinition } from './tools';
import { ALL_COUNTRY_SLUGS } from './countries';

export const EXTRA_TOOLS: ToolDefinition[] = [
  {
    id: 'domestic-shipping-cost',
    slug: 'domestic-shipping-cost-calculator',
    name: 'Domestic Shipping Cost Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'Home',
    description:
      'Estimate national parcel and courier charges from zone multiplier, chargeable weight, fuel surcharge, and COD or residential handling fees.',
    intro:
      'Plan domestic parcel budgets accurately by combining actual vs. volumetric weight, carrier zone multiplier, fuel adjustment, and optional residential or COD fees.',
    seoTitle: 'Domestic Shipping Cost Calculator – National Parcel Estimator | RajShippingBox',
    seoDescription:
      'Estimate domestic shipping costs using package weight, dimensions, zone multiplier, fuel surcharge, and handling fees with flexible regional currencies.',
    formula: 'Domestic Total = (Chargeable Weight × Rate × Zone Multiplier) + Fuel Surcharge + Handling + COD/Residential Fee',
    formulaNote:
      'Chargeable weight uses the greater of actual gross weight and volumetric weight ((L × W × H) ÷ divisor). Enter rates from your domestic carrier contract.',
    explanation: [
      'Domestic courier tariffs divide a country into distance zones (local, regional, national, and remote). Longer zones apply a higher base rate or zone multiplier on top of chargeable weight.',
      'This calculator compares scale weight against volumetric weight automatically, multiplies by your entered domestic rate and zone factor, and breaks down surcharges clearly.',
    ],
    example: {
      scenario: 'Regional domestic parcel weighing 4 kg (40 × 30 × 25 cm) with ₹45/kg base rate, 1.25× zone factor, and 10% fuel surcharge.',
      inputs: ['Actual Weight: 4 kg', 'Dimensions: 40 × 30 × 25 cm (÷5000)', 'Base Rate: ₹45/kg', 'Zone Multiplier: 1.25×', 'Fuel: 10%'],
      steps: [
        'Volumetric Weight = (40 × 30 × 25) ÷ 5000 = 6.00 kg',
        'Chargeable Weight = max(4, 6) = 6.00 kg',
        'Base Zone Charge = 6 × ₹45 × 1.25 = ₹337.50',
        'Fuel Surcharge (10%) = ₹33.75',
      ],
      result: 'Estimated Domestic Shipping Cost: ₹371.25',
    },
    faqs: [
      {
        question: 'Does this tool fetch live domestic courier tariffs?',
        answer:
          'No. Live courier prices vary by contract, pickup postcode, and surcharge schedules. Enter your quoted per-unit rate and zone multiplier for a transparent estimate.',
      },
      {
        question: 'How do residential and COD fees affect domestic parcels?',
        answer:
          'Many national carriers add a flat surcharge for home deliveries or Cash on Delivery collection. Enter those figures inside the optional fee inputs to reflect your final bill.',
      },
      {
        question: 'Can I switch between kilograms/cm and pounds/inches?',
        answer:
          'Yes. Select kg/cm or lb/in along with your local currency before calculating.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'express-shipping-cost-calculator',
      'courier-rate-calculator',
      'volumetric-weight-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Parcel Calculators', 'Shipping Cost'],
    transportModes: ['Road', 'Courier', 'Air'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes'],
    supportedUnits: ['kg', 'lb', 'cm', 'in'],
    supportsCurrency: true,
    keywords: ['domestic', 'national', 'parcel', 'zone', 'cod', 'local courier', 'inside country'],
    addedOrder: 19,
    dateAdded: '2026-12-18',
    howToUse: [
      'Choose your preferred currency and unit system (kg/cm or lb/in).',
      'Enter actual package weight and outer box dimensions plus your carrier’s volumetric divisor.',
      'Input your base rate per unit, distance zone multiplier, fuel surcharge %, and any handling/COD fees.',
      'Click Calculate to review the itemized domestic shipping estimate and copy the summary.',
    ],
    limitations: [
      'Does not query live postal or courier APIs; results depend entirely on your user-entered tariff rates.',
      'Remote-area, peak-season, or GST/VAT taxes must be added manually if applicable.',
    ],
  },
  {
    id: 'express-shipping-cost',
    slug: 'express-shipping-cost-calculator',
    name: 'Express Shipping Cost Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'Zap',
    description:
      'Compare urgent courier and priority air express shipping estimates against standard shipping using user-entered priority multipliers and fees.',
    intro:
      'Model same-day, next-day, or priority international express parcel pricing side by side with standard transit costs.',
    seoTitle: 'Express Shipping Cost Calculator – Priority & Next-Day Estimator | RajShippingBox',
    seoDescription:
      'Calculate express and priority courier costs from chargeable weight, urgency multiplier, fuel surcharge, and urgent handling fees.',
    formula: 'Express Cost = (Chargeable Weight × Standard Rate × Express Multiplier) + Urgent Handling + Fuel Surcharge',
    formulaNote:
      'Shows the exact incremental cost (premium) over standard shipping so you can decide whether faster delivery justifies the budget.',
    explanation: [
      'Urgent express services (next-day air, priority overnight, time-definite morning delivery) apply higher per-kg tariffs or urgency multipliers on top of standard rates.',
      'Use this estimator to compare standard versus express totals clearly before committing to a priority booking.',
    ],
    example: {
      scenario: 'Urgent 3 kg parcel (35 × 25 × 20 cm) at $6.00/kg standard rate, 1.8× express multiplier, and $12 priority fee.',
      inputs: ['Actual Weight: 3 kg', 'Volumetric: 3.5 kg (÷5000)', 'Standard Rate: $6.00/kg', 'Express Multiplier: 1.8×', 'Urgent Fee: $12'],
      steps: [
        'Standard Base = 3.5 × $6.00 = $21.00',
        'Express Base = 3.5 × $6.00 × 1.8 = $37.80',
        'Add Urgent Handling = $37.80 + $12.00 = $49.80',
      ],
      result: 'Estimated Express Total: $49.80 (+$28.80 premium vs. standard)',
    },
    faqs: [
      {
        question: 'Does this guarantee next-day or overnight delivery?',
        answer:
          'No. Cutoff times, flight schedules, weather, and customs inspections affect actual delivery times. Always confirm service guarantees directly with your courier.',
      },
      {
        question: 'What divisor do express couriers typically use?',
        answer:
          'Most global air express networks apply 5000 (cm³/kg) or 139 (in³/lb). Check your carrier agreement to confirm.',
      },
      {
        question: 'Can I compare two express tiers?',
        answer:
          'Yes. Change the express multiplier and handling fee—or open the Shipping Rate Comparison Calculator to compare up to 4 carrier quotes side by side.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'domestic-shipping-cost-calculator',
      'shipping-rate-comparison-calculator',
      'delivery-date-estimator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Parcel Calculators', 'Shipping Cost', 'Delivery Planning'],
    transportModes: ['Air', 'Courier'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Boxes'],
    supportedUnits: ['kg', 'lb', 'cm', 'in'],
    supportsCurrency: true,
    keywords: ['express', 'priority', 'overnight', 'next day', 'urgent', 'same day', 'air express'],
    addedOrder: 20,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select currency and measurement units.',
      'Enter actual weight, dimensions, and volumetric divisor.',
      'Enter your standard per-unit rate, the express multiplier (or enter your express rate ratio), urgent pickup/handling fee, and fuel surcharge %.',
      'Review both Express Total and Standard vs. Express premium side by side.',
    ],
    limitations: [
      'Express multipliers vary widely by carrier lane and account volume.',
      'Does not validate carrier cutoff times or guarantee delivery dates.',
    ],
  },
  {
    id: 'shipping-insurance-cost',
    slug: 'shipping-insurance-cost-calculator',
    name: 'Shipping Insurance Cost Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'Shield',
    description:
      'Estimate cargo or parcel transit insurance premiums from declared goods value, optional freight inclusion, policy rate %, and minimum fee.',
    intro:
      'Calculate estimated transit insurance premiums for domestic parcels, air cargo, or ocean shipments using standard CIF-plus-uplift (110%) or custom insured value rules.',
    seoTitle: 'Shipping Insurance Cost Calculator – Cargo Premium Estimator | RajShippingBox',
    seoDescription:
      'Estimate parcel and cargo shipping insurance premiums from declared value, freight cost, insured uplift %, policy rate, and deductible notes.',
    formula: 'Insurance Premium = max(Minimum Fee, (Insured Value × Rate % ÷ 100))',
    formulaNote:
      'Commercial cargo policies commonly insure 110% of CIF value (goods + freight) to cover administrative replacement expenses.',
    explanation: [
      'Standard carrier liability caps are often far lower than the commercial value of fragile, electronic, or bulk goods. Transit insurance bridges that gap for a small percentage of shipment value.',
      'Enter your goods value, optional freight value, uplift percentage (such as 100% or 110%), your insurer’s rate %, and any minimum policy fee to estimate the premium.',
    ],
    example: {
      scenario: 'Insuring $5,000 commercial cargo plus $600 freight at 110% uplift and 0.65% policy rate ($15 minimum).',
      inputs: ['Goods Value: $5,000', 'Freight Included: $600', 'Uplift: 110%', 'Rate: 0.65%', 'Minimum Fee: $15'],
      steps: [
        'Insured Base = ($5,000 + $600) × 110% = $6,160.00',
        'Calculated Premium = $6,160 × 0.65% = $40.04',
        'Apply Minimum Fee = max($15.00, $40.04) = $40.04',
      ],
      result: 'Estimated Insurance Premium: $40.04 (0.72% effective ratio)',
    },
    faqs: [
      {
        question: 'Why do freight insurers often use 110% of CIF value?',
        answer:
          'The extra 10% covers incidental expenses, documentation, and expected margin associated with replacing lost or damaged cargo in transit.',
      },
      {
        question: 'Is this an official insurance quote?',
        answer:
          'No. Actual premiums depend on commodity risk class, packaging quality, trade lane, exclusions, and insurer underwriting terms.',
      },
      {
        question: 'Does carrier declared value cover customs duties?',
        answer:
          'Standard cargo policies generally cover goods and freight; check whether your policy allows insuring destination duties separately.',
      },
    ],
    relatedSlugs: [
      'international-shipping-cost-calculator',
      'freight-cost-calculator',
      'import-duty-calculator',
      'shipping-profit-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['International Shipping', 'Shipping Cost', 'Cargo Tools', 'Freight Calculators'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Estimators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['currency'],
    supportsCurrency: true,
    keywords: ['insurance', 'cargo insurance', 'declared value', 'premium', 'transit protection', 'cif 110%'],
    addedOrder: 21,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select your currency and enter the declared value of the goods.',
      'Optionally include shipping/freight cost and set the coverage uplift (typically 100% or 110%).',
      'Enter your insurer’s percentage rate, minimum policy fee, and optional deductible percentage.',
      'Click Calculate to see the insured base and estimated premium.',
    ],
    limitations: [
      'Does not underwrite policies or quote live insurer tariffs.',
      'Excluded goods, war/strike clauses, and deductibles must be confirmed in your policy wording.',
    ],
  },
  {
    id: 'package-dimension-converter',
    slug: 'package-dimension-converter',
    name: 'Package Dimension Converter',
    category: 'weight-calculators',
    categoryTag: 'WEIGHT',
    featured: false,
    icon: 'Ruler',
    description:
      'Convert shipping carton dimensions (L × W × H) simultaneously across centimetres, millimetres, metres, inches, and feet with instant volume totals.',
    intro:
      'Switch box measurements accurately between metric and imperial shipping documents while viewing length + girth, cubic centimetres, cubic inches, CBM, and cubic feet.',
    seoTitle: 'Package Dimension Converter – Convert Box Sizes cm, mm, m, in, ft | RajShippingBox',
    seoDescription:
      'Convert package length, width, and height between cm, mm, m, inches, and feet with instant girth, CBM, and cubic foot calculations.',
    formula: '1 in = 2.54 cm = 25.4 mm · 1 ft = 30.48 cm · Length + Girth = L + 2 × (W + H)',
    formulaNote:
      'Conversions use exact international definitions (1 inch = 25.4 mm). Longest side is used when computing standard carrier Length + Girth.',
    explanation: [
      'Cross-border suppliers and carriers routinely mix centimetres, millimetres, inches, and feet on packing lists and parcel forms. Manually converting each axis invites costly measurement mistakes.',
      'Enter one carton’s L × W × H in any unit and get synchronized values across all five shipping length units plus volume and carrier Length + Girth checks.',
    ],
    example: {
      scenario: 'Converting a 24 × 18 × 12 inch US export box into metric cm, metres, and CBM.',
      inputs: ['Length: 24 in', 'Width: 18 in', 'Height: 12 in'],
      steps: [
        'Length: 24 × 2.54 = 60.96 cm (0.610 m)',
        'Width: 18 × 2.54 = 45.72 cm (0.457 m)',
        'Height: 12 × 2.54 = 30.48 cm (0.305 m)',
        'Volume: 0.08495 CBM (3.00 CFT)',
      ],
      result: '60.96 × 45.72 × 30.48 cm · 0.0850 CBM · Girth: 213.36 cm',
    },
    faqs: [
      {
        question: 'What is Length + Girth in parcel shipping?',
        answer:
          'Length + Girth equals the longest side plus twice the width plus twice the height (L + 2W + 2H). Express and postal carriers use it to check maximum oversize limits.',
      },
      {
        question: 'Should dimensions be rounded up for carrier bookings?',
        answer:
          'Yes. Most parcel networks round fractional measurements up to the next whole centimetre or inch. Always check your carrier’s rounding rule.',
      },
      {
        question: 'How does this relate to volumetric weight?',
        answer:
          'Once you convert dimensions to cm or inches, pass them directly to our Volumetric Weight Calculator with your carrier divisor to check DIM weight.',
      },
    ],
    relatedSlugs: [
      'cargo-weight-converter',
      'volumetric-weight-calculator',
      'packaging-size-calculator',
      'cbm-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Package Weight', 'Parcel Calculators', 'Courier Tools', 'Warehouse Tools'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Converters',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets'],
    supportedUnits: ['cm', 'mm', 'm', 'in', 'ft', 'CBM', 'CFT'],
    supportsCurrency: false,
    keywords: ['dimension converter', 'cm to inches', 'box size converter', 'girth', 'length width height', 'feet to metres'],
    addedOrder: 22,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select your source dimension unit (cm, mm, m, in, or ft).',
      'Enter the outer Length, Width, and Height of the package.',
      'Click Convert (or review instant outputs) across all metric and imperial units, volume, and Length + Girth.',
    ],
    limitations: [
      'Uses exact geometric conversion without applying carrier-specific ceiling rounding.',
      'Does not validate specific carrier maximum oversize thresholds automatically.',
    ],
  },
  {
    id: 'pallet-load-calculator',
    slug: 'pallet-load-calculator',
    name: 'Pallet Load Calculator',
    category: 'freight-tools',
    categoryTag: 'FREIGHT',
    featured: false,
    icon: 'Layers',
    description:
      'Estimate how many uniform cartons fit per layer and total stacked height on EUR, US GMA, UK, Industrial, or custom pallets with weight limit checks.',
    intro:
      'Optimize warehouse palletizing and LTL freight planning by checking carton orientation, layer counts, maximum stack height, pallet tare weight, and safe load limits.',
    seoTitle: 'Pallet Load Calculator – Carton Fit per EUR, US & Custom Pallet | RajShippingBox',
    seoDescription:
      'Calculate how many boxes fit on a Euro pallet (120×80 cm), US GMA pallet (120×100 cm / 48×40 in), or custom pallet with height and payload checks.',
    formula: 'Boxes per Pallet = Boxes per Layer × floor((Max Height − Pallet Deck Height) ÷ Box Height)',
    formulaNote:
      'Compares standard and 90° rotated horizontal layer layouts and caps quantity if max pallet load weight is exceeded.',
    explanation: [
      'Proper pallet configuration lowers LTL freight spend, reduces overhang damage, and helps warehouse teams prepare accurate gross shipping weights including the wooden pallet tare weight.',
      'Choose a standard pallet preset (Euro 120×80 cm, ISO/UK 120×100 cm, US 48×40 in, Asia 110×110 cm) or enter custom dimensions along with maximum allowable stacked height and box weight.',
    ],
    example: {
      scenario: 'Stacking 40 × 30 × 25 cm cartons (8 kg each) onto a Euro pallet (120 × 80 cm, 15 cm deck, 150 cm max height).',
      inputs: ['Pallet: EUR (120 × 80 cm)', 'Box: 40 × 30 × 25 cm', 'Box Weight: 8 kg', 'Max Height: 150 cm', 'Pallet Tare: 25 kg'],
      steps: [
        'Boxes per Layer: (120÷40)=3 × (80÷30)=2 = 6, OR rotated (120÷30)=4 × (80÷40)=2 = 8 boxes/layer',
        'Usable Stack Height = 150 − 15 = 135 cm → floor(135÷25) = 5 layers',
        'Total Cartons = 8 × 5 = 40 boxes',
        'Total Gross Weight = (40 × 8) + 25 = 345 kg',
      ],
      result: '40 cartons/pallet (8/layer × 5 layers) · 345 kg gross · 140 cm height',
    },
    faqs: [
      {
        question: 'What are standard EUR and US pallet dimensions?',
        answer:
          'A standard EUR (EPAL) pallet measures 120 × 80 cm, while a standard US GMA pallet measures 48 × 40 inches (121.9 × 101.6 cm) and ISO/UK pallets commonly measure 120 × 100 cm.',
      },
      {
        question: 'Does the calculator allow carton overhang?',
        answer:
          'No. For safe stacking and freight protection, the estimator uses zero overhang strictly inside the pallet footprint.',
      },
      {
        question: 'Does it check forklift/rack weight limits?',
        answer:
          'Yes. Enter your maximum safe cargo weight limit and the tool highlights when weight—not stack height—caps the number of cartons.',
      },
    ],
    relatedSlugs: [
      'container-loading-calculator',
      'cbm-calculator',
      'freight-cost-calculator',
      'warehouse-storage-cost-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Freight Calculators', 'Cargo Tools', 'Warehouse Tools', 'Logistics Planning'],
    transportModes: ['Road', 'Sea', 'Air', 'Rail', 'Multimodal'],
    toolType: 'Planners',
    packageTypes: ['Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['cm', 'in', 'kg', 'lb', 'CBM'],
    supportsCurrency: false,
    keywords: ['pallet', 'euro pallet', 'gma pallet', 'boxes per pallet', 'palletizing', 'stacking', 'ti hi'],
    addedOrder: 23,
    dateAdded: '2026-12-18',
    howToUse: [
      'Pick a standard pallet preset (EUR, ISO/UK, US GMA, Asia) or select Custom.',
      'Enter carton length, width, height, and optional unit weight.',
      'Set maximum total stacked height (including pallet base), pallet tare weight, and maximum allowed weight.',
      'Click Calculate to see boxes per layer, layers, gross weight, and footprint efficiency.',
    ],
    limitations: [
      'Assumes uniform rectangular cartons placed strictly upright without mixed orientations or pinwheel interlocking patterns.',
      'Verify dynamic forklift, racking, and airline pallet contour limits before physical loading.',
    ],
  },
  {
    id: 'delivery-cost-per-km',
    slug: 'delivery-cost-per-km-calculator',
    name: 'Delivery Cost per KM Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Route',
    description:
      'Calculate operating delivery cost per kilometre (or mile) using fuel, driver wages, maintenance, tolls, vehicle depreciation, and trip distance.',
    intro:
      'Determine true fleet and last-mile transport economics by combining variable per-trip costs and fixed allocations into a clear cost per km/mile and cost per stop figure.',
    seoTitle: 'Delivery Cost per KM Calculator – Fleet & Last-Mile Cost | RajShippingBox',
    seoDescription:
      'Calculate delivery cost per km or mile including fuel, driver pay, maintenance, tolls, depreciation, and cost per delivery drop.',
    formula: 'Cost per Distance = (Fuel + Driver + Maintenance + Tolls + Fixed/Overhead) ÷ Total Trip Distance',
    formulaNote:
      'Switch between kilometres (km) and miles (mi). Add delivery drop count to compute average cost per stop.',
    explanation: [
      'Quoting road delivery purely on fuel often underprices routes significantly. Driver labor, tires, scheduled servicing, insurance/depreciation, and highway tolls all contribute to real operating cost.',
      'Enter your trip distance and cost components to compute total trip expense, exact cost per km/mile, and cost per delivery stop.',
    ],
    example: {
      scenario: 'Regional van route covering 220 km with 12 stops.',
      inputs: ['Distance: 220 km', 'Fuel: $32', 'Driver Pay: $48', 'Maintenance: $18', 'Tolls & Overhead: $14', 'Stops: 12'],
      steps: [
        'Total Route Cost = $32 + $48 + $18 + $14 = $112.00',
        'Cost per km = $112.00 ÷ 220 = $0.51/km',
        'Cost per Drop = $112.00 ÷ 12 = $9.33/stop',
      ],
      result: '$0.51 per km · $9.33 per delivery stop ($112.00 total)',
    },
    faqs: [
      {
        question: 'Should I include empty return mileage (deadhead km)?',
        answer:
          'Yes. Include total round-trip distance driven—both loaded and empty return miles—so your cost per km reflects true fleet spend.',
      },
      {
        question: 'Can I use this for miles instead of kilometres?',
        answer:
          'Yes. Toggle the distance unit between km and mi to match your country or fleet reporting standard.',
      },
      {
        question: 'How does this differ from the Fuel Cost Calculator?',
        answer:
          'The Fuel Cost Calculator focuses purely on fuel consumption and price, whereas Delivery Cost per KM includes driver, maintenance, toll, and fixed overhead costs.',
      },
    ],
    relatedSlugs: [
      'fuel-cost-for-delivery-calculator',
      'distance-calculator-for-shipping',
      'courier-rate-calculator',
      'shipping-profit-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Transportation Tools', 'Delivery Planning', 'Logistics Planning', 'Shipping Cost'],
    transportModes: ['Road', 'Courier'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['km', 'mi'],
    supportsCurrency: true,
    keywords: ['cost per km', 'cost per mile', 'last mile', 'fleet cost', 'trucking rate', 'delivery van', 'cost per stop'],
    addedOrder: 24,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select currency and distance unit (km or mi).',
      'Enter total trip distance (including return miles if applicable) and number of delivery stops.',
      'Fill in your fuel expense, driver wages, maintenance allocation, tolls, and fixed vehicle overhead.',
      'Click Calculate to get total route cost, cost per km/mile, and cost per delivery stop.',
    ],
    limitations: [
      'Does not calculate live fuel prices or highway toll schedules automatically.',
      'Depreciation and maintenance allocations are simplified per-trip figures entered by the user.',
    ],
  },
  {
    id: 'fuel-cost-for-delivery',
    slug: 'fuel-cost-for-delivery-calculator',
    name: 'Fuel Cost for Delivery Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Fuel',
    description:
      'Estimate fuel volume required and trip fuel expense for delivery vans or trucks using distance, fuel efficiency (km/L, L/100km, or MPG), and fuel price.',
    intro:
      'Budget single or round-trip road delivery fuel usage across any efficiency format—km per litre, litres per 100 km, or miles per gallon.',
    seoTitle: 'Fuel Cost for Delivery Calculator – Trip Fuel Estimator | RajShippingBox',
    seoDescription:
      'Calculate delivery trip fuel volume and total fuel cost from route distance, vehicle efficiency (km/L, L/100km, MPG), and fuel price.',
    formula: 'Fuel Cost = (Trip Distance ÷ Efficiency) × Fuel Price per Litre/Gallon',
    formulaNote:
      'Supports optional round-trip doubling and extra idle/traffic buffer percentage for realistic city delivery routes.',
    explanation: [
      'Fuel is typically the largest variable cost in road freight and courier operations. Estimating required litres or gallons before dispatch helps control budgets and set accurate fuel surcharges.',
      'Choose your preferred efficiency metric, enter one-way distance, fuel price, and optional round-trip or traffic buffer to see exact fuel volume, total cost, and fuel cost per km/mile.',
    ],
    example: {
      scenario: '360 km round-trip cargo van delivery averaging 11 km/L at $1.45/L with 10% traffic buffer.',
      inputs: ['Distance: 180 km one-way (round-trip enabled)', 'Efficiency: 11 km/L', 'Fuel Price: $1.45/L', 'Traffic Buffer: 10%'],
      steps: [
        'Total Distance = 360 km',
        'Base Fuel = 360 ÷ 11 = 32.73 L',
        'With 10% Buffer = 36.00 L',
        'Estimated Fuel Cost = 36.00 × $1.45 = $52.20',
      ],
      result: '36.00 L required · $52.20 estimated fuel cost ($0.145/km)',
    },
    faqs: [
      {
        question: 'Does this support both US MPG and metric km/L or L/100km?',
        answer:
          'Yes. Choose km/L, L/100km, or MPG (US) in the efficiency selector and the calculator adjusts volume and price units accordingly.',
      },
      {
        question: 'Why add a traffic or idle buffer?',
        answer:
          'Stop-and-go urban deliveries, refrigeration units, and heavy cargo loads increase fuel consumption compared to steady highway cruising figures.',
      },
      {
        question: 'Are live petrol or diesel prices pulled automatically?',
        answer:
          'No. Enter your local fuel price per litre or gallon for an accurate estimate.',
      },
    ],
    relatedSlugs: [
      'delivery-cost-per-km-calculator',
      'distance-calculator-for-shipping',
      'courier-rate-calculator',
      'freight-cost-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Transportation Tools', 'Delivery Planning', 'Logistics Planning', 'Shipping Cost'],
    transportModes: ['Road', 'Courier'],
    toolType: 'Estimators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['km', 'mi', 'L', 'gal'],
    supportsCurrency: true,
    keywords: ['fuel cost', 'diesel', 'petrol', 'mileage', 'km/l', 'mpg', 'delivery fuel', 'trip cost'],
    addedOrder: 25,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select your currency and efficiency unit (km/L, L/100km, or MPG).',
      'Enter one-way trip distance and toggle Round Trip if calculating both legs.',
      'Input your vehicle’s fuel efficiency, local fuel price, and optional traffic/load buffer percentage.',
      'Click Calculate to see total fuel needed, total expense, and fuel cost per km/mile.',
    ],
    limitations: [
      'Uses constant average efficiency; hills, heavy payloads, and weather can change real-world consumption.',
      'Does not fetch real-time regional fuel pump prices.',
    ],
  },
  {
    id: 'warehouse-storage-cost',
    slug: 'warehouse-storage-cost-calculator',
    name: 'Warehouse Storage Cost Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'Warehouse',
    description:
      'Estimate monthly and period warehouse storage fees billed by pallet position, cubic metre (CBM), or floor area (sq ft / sq m) plus handling charges.',
    intro:
      'Compare 3PL storage quotes and budget inbound, monthly racking, and outbound handling fees accurately across pallets, CBM, or square footage.',
    seoTitle: 'Warehouse Storage Cost Calculator – Pallet, CBM & Sq Ft Fees | RajShippingBox',
    seoDescription:
      'Calculate warehouse and 3PL storage costs by pallet count, CBM volume, or floor area including inbound/outbound handling fees.',
    formula: 'Storage Total = (Units × Monthly Rate × Duration Months) + Inbound/Outbound Handling + Admin Fee',
    formulaNote:
      'Supports daily pro-rated durations or full monthly billing cycles based on your 3PL agreement.',
    explanation: [
      'Third-party logistics (3PL) warehouses typically bill storage using one of three pricing models: per pallet position per month, per cubic metre (CBM) per month, or per square foot/metre leased.',
      'Select your billing basis, enter storage quantity, rate, duration, and inbound/outbound handling charges to estimate total warehouse spend and average cost per unit.',
    ],
    example: {
      scenario: 'Storing 40 pallets for 2 months at $16/pallet/month with $6 inbound/outbound handling per pallet.',
      inputs: ['Basis: Pallet Positions', 'Quantity: 40 pallets', 'Rate: $16/pallet/month', 'Duration: 2 months', 'Handling: $6/pallet each way'],
      steps: [
        'Monthly Storage = 40 × $16 = $640.00',
        'Storage (2 months) = $1,280.00',
        'Inbound + Outbound Handling = 40 × ($6 + $6) = $480.00',
      ],
      result: 'Total Warehouse Cost: $1,760.00 ($44.00 per pallet)',
    },
    faqs: [
      {
        question: 'Which warehouse billing basis should I pick?',
        answer:
          'Match the basis printed on your 3PL quote: Pallet for rack storage, CBM for consolidated/shelf cargo, or Sq Ft / Sq M for dedicated leased floor space.',
      },
      {
        question: 'Does this account for minimum monthly billing?',
        answer:
          'Enter any fixed minimum or account management fee in the Monthly Admin/Account Fee field.',
      },
      {
        question: 'Are climate-controlled or hazmat surcharges included?',
        answer:
          'You can reflect temperature-controlled or dangerous-goods storage rates directly inside the unit storage rate field.',
      },
    ],
    relatedSlugs: [
      'inventory-holding-cost-calculator',
      'pallet-load-calculator',
      'order-fulfillment-cost-calculator',
      'cbm-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Warehouse Tools', 'Logistics Planning', 'Cargo Tools'],
    transportModes: ['Multimodal', 'Road'],
    toolType: 'Calculators',
    packageTypes: ['Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['pallets', 'CBM', 'sq ft', 'sq m'],
    supportsCurrency: true,
    keywords: ['warehouse', '3pl', 'storage fee', 'pallet storage', 'cbm storage', 'warehousing cost', 'rent'],
    addedOrder: 26,
    dateAdded: '2026-12-18',
    howToUse: [
      'Choose your currency and billing basis (Pallet, CBM, Sq Ft, or Sq M).',
      'Enter quantity stored, monthly rate per unit, and storage duration in months.',
      'Add inbound receiving fee, outbound dispatch fee, and any monthly account fee.',
      'Click Calculate to inspect total storage cost, monthly average, and effective cost per unit.',
    ],
    limitations: [
      'Assumes constant average inventory level across the selected duration.',
      'Long-term aging surcharges and stock-count audit fees should be added manually if applicable.',
    ],
  },
  {
    id: 'inventory-holding-cost',
    slug: 'inventory-holding-cost-calculator',
    name: 'Inventory Holding Cost Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'BarChart3',
    description:
      'Calculate annual and monthly inventory carrying costs (capital, storage, insurance, shrinkage/obsolescence) and your carrying cost percentage.',
    intro:
      'Measure the true financial cost of holding stock in warehouses so you can balance safety stock levels, reorder quantities, and cash flow.',
    seoTitle: 'Inventory Holding Cost Calculator – Carrying Cost % Tool | RajShippingBox',
    seoDescription:
      'Calculate annual and monthly inventory holding costs and carrying cost percentage from stock value, capital cost, storage, insurance, and shrinkage.',
    formula: 'Carrying Cost % = ((Capital + Storage + Insurance + Shrinkage/Obsolescence) ÷ Average Inventory Value) × 100',
    formulaNote:
      'Many supply chain benchmarks place annual holding costs between 15% and 30% of average stock value depending on industry and storage requirements.',
    explanation: [
      'Inventory sitting on warehouse shelves ties up working capital and accrues ongoing warehousing, insurance, tax, damage, and obsolescence expenses.',
      'Enter your average inventory value along with annual percentages for cost of capital, warehousing/service, insurance, and risk/shrinkage to quantify annual, monthly, and daily carrying cost.',
    ],
    example: {
      scenario: 'Holding $120,000 average inventory at 8% capital, 6% storage, 2% insurance, and 4% obsolescence/shrinkage.',
      inputs: ['Inventory Value: $120,000', 'Capital: 8%', 'Storage: 6%', 'Insurance: 2%', 'Risk/Shrinkage: 4%'],
      steps: [
        'Total Carrying Rate = 8% + 6% + 2% + 4% = 20%',
        'Annual Holding Cost = $120,000 × 20% = $24,000',
        'Monthly Holding Cost = $24,000 ÷ 12 = $2,000',
      ],
      result: '$24,000/year · $2,000/month (20.0% carrying cost rate)',
    },
    faqs: [
      {
        question: 'What is included in inventory risk or shrinkage cost?',
        answer:
          'Shrinkage covers damaged cartons, theft, spoilage, expired stock, and slow-moving products discounted due to obsolescence.',
      },
      {
        question: 'How does holding cost help optimize reorder timing?',
        answer:
          'Higher carrying costs favor smaller, more frequent replenishment orders, while very low carrying costs and high shipping/setup costs favor larger bulk orders.',
      },
      {
        question: 'Should average inventory value be based on cost or retail price?',
        answer:
          'Always use landed unit cost (purchase + freight + duty), not selling retail price, because that reflects the capital actually tied up in stock.',
      },
    ],
    relatedSlugs: [
      'warehouse-storage-cost-calculator',
      'order-fulfillment-cost-calculator',
      'import-duty-calculator',
      'shipping-profit-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Warehouse Tools', 'Logistics Planning'],
    transportModes: ['Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['currency', '%'],
    supportsCurrency: true,
    keywords: ['inventory holding cost', 'carrying cost', 'stock cost', 'working capital', 'shrinkage', 'obsolescence'],
    addedOrder: 27,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select currency and enter your average inventory value (at landed cost).',
      'Enter annual percentages for cost of capital, warehousing/storage, insurance/taxes, and risk/shrinkage.',
      'Click Calculate to see annual, monthly, and daily carrying cost plus total carrying percentage.',
    ],
    limitations: [
      'Assumes steady average inventory value over a 12-month period.',
      'Does not calculate EOQ automatically—use your carrying rate inside your own replenishment model.',
    ],
  },
  {
    id: 'currency-conversion-calculator',
    slug: 'currency-conversion-calculator',
    name: 'Currency Conversion Calculator',
    category: 'customs-duty',
    categoryTag: 'CUSTOMS',
    featured: false,
    icon: 'Coins',
    description:
      'Convert shipping invoices, freight quotes, and customs values using your own user-entered exchange rate plus optional bank/FX spread percentage.',
    intro:
      'Convert supplier invoices or freight quotes accurately between international currencies using the exact exchange rate offered by your bank, card, or customs notice.',
    seoTitle: 'Currency Conversion Calculator – Freight & Invoice FX Estimator | RajShippingBox',
    seoDescription:
      'Convert shipping and freight quotes using your user-entered exchange rate and optional FX bank fee spread. Zero fake live rates.',
    formula: 'Converted Amount = (Amount × User Exchange Rate) × (1 − FX Fee %)  [or + FX Markup depending on payment direction]',
    formulaNote:
      'No live exchange rate API is connected. You enter the exact FX rate from your bank, customs authority, or invoice so results stay transparent and honest.',
    explanation: [
      'International shipping quotes often arrive in USD, EUR, or local port currencies while businesses budget in INR, GBP, CAD, AUD, AED, SGD, or JPY. Official customs exchange rates also differ slightly from live market tickers.',
      'Select your source and target currencies, type in the exact exchange rate you are quoted, and optionally include your bank/payment conversion fee percentage to see both raw conversion and net effective rate.',
    ],
    example: {
      scenario: 'Converting a $1,250 USD freight quote to INR at a user-entered bank rate of 84.20 with 1.5% FX markup.',
      inputs: ['Amount: 1,250 USD', 'Target: INR', 'User Rate: 1 USD = 84.20 INR', 'FX Fee Markup: 1.5%'],
      steps: [
        'Base Conversion = 1,250 × 84.20 = ₹105,250.00',
        'FX Conversion Fee (1.5%) = ₹1,578.75',
        'Total Effective Cost = ₹106,828.75',
      ],
      result: '₹106,828.75 total payable (effective rate: 85.463 INR/USD)',
    },
    faqs: [
      {
        question: 'Does this calculator pull live real-time FX exchange rates?',
        answer:
          'No. To avoid inaccurate or outdated hardcoded rates, you enter your exact bank, payment processor, or customs exchange rate manually.',
      },
      {
        question: 'Why should I include an FX fee or markup percentage?',
        answer:
          'Banks and credit cards routinely add 1%–3.5% foreign exchange spreads on top of mid-market rates. Including that fee reveals your true landed freight cost.',
      },
      {
        question: 'Which currencies are supported?',
        answer:
          'All 10 platform country currencies are listed (INR, USD, GBP, CAD, AUD, EUR, AED, SGD, JPY) plus custom conversion between any pair using your entered rate.',
      },
    ],
    relatedSlugs: [
      'international-shipping-cost-calculator',
      'customs-duty-calculator',
      'import-duty-calculator',
      'shipping-rate-comparison-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['International Shipping', 'Customs and Duties', 'Shipping Cost'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Converters',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['INR', 'USD', 'GBP', 'CAD', 'AUD', 'EUR', 'AED', 'SGD', 'JPY'],
    supportsCurrency: true,
    keywords: ['currency', 'exchange rate', 'fx', 'invoice converter', 'usd to inr', 'eur to usd', 'customs currency'],
    addedOrder: 28,
    dateAdded: '2026-12-18',
    howToUse: [
      'Choose source currency, target currency, and invoice amount.',
      'Enter the exact exchange rate (1 Source = X Target) from your bank, invoice, or official customs portal.',
      'Optionally add a bank/card FX markup percentage to see true total payable.',
      'Click Convert to inspect base value, FX fee, total cost, and effective inverse rate.',
    ],
    limitations: [
      'Does not connect to a live FX market feed—never assumes or fabricates current exchange rates.',
      'Official customs assessment rates are updated periodically by each country’s customs authority.',
    ],
  },
  {
    id: 'incoterms-reference-helper',
    slug: 'incoterms-reference-helper',
    name: 'Incoterms Reference Helper',
    category: 'customs-duty',
    categoryTag: 'CUSTOMS',
    featured: false,
    icon: 'FileText',
    description:
      'Interactive selector covering all 11 ICC Incoterms® 2020 rules (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU, DDP) showing seller vs. buyer duties.',
    intro:
      'Quickly compare export clearance, main freight, cargo insurance, unloading, and import duty responsibilities across all 11 Incoterms® 2020 trade terms.',
    seoTitle: 'Incoterms 2020 Reference Helper – Interactive Responsibility Checker | RajShippingBox',
    seoDescription:
      'Compare seller vs. buyer responsibilities, risk transfer points, transport modes, and insurance rules across all 11 Incoterms 2020 trade terms.',
    formula: 'Structured Responsibility Matrix (ICC Incoterms® 2020 Reference)',
    formulaNote:
      'Summary reference for commercial planning only—always specify the exact named port/place and consult the official ICC text or trade counsel for contracts.',
    explanation: [
      'Incoterms® (International Commercial Terms) define exactly who arranges transport, pays freight and insurance, clears export/import customs, and bears the risk of loss at each stage of an international shipment.',
      'Filter by transport mode (All Modes vs. Sea/Inland Waterway Only) and click any term to inspect a clear step-by-step responsibility breakdown between Seller and Buyer.',
    ],
    example: {
      scenario: 'Comparing FOB vs. CIF for a containerized sea export shipment.',
      inputs: ['Filter: Sea / Waterway', 'Selected Terms: FOB & CIF'],
      steps: [
        'FOB: Seller loads goods on board vessel at origin; Buyer pays ocean freight, insurance, and import customs.',
        'CIF: Seller pays ocean freight and minimum cargo insurance to destination port; risk still transfers once loaded on board at origin.',
      ],
      result: 'Clear seller vs. buyer cost & risk transfer breakdown',
    },
    faqs: [
      {
        question: 'Which Incoterms® are strictly for sea and inland waterway transport?',
        answer:
          'FAS, FOB, CFR, and CIF are officially intended for sea and inland waterway shipping only. For containerized or air/road cargo, ICC recommends FCA, CPT, or CIP.',
      },
      {
        question: 'Under DDP, who pays import duties and VAT/GST?',
        answer:
          'Under DDP (Delivered Duty Paid), the Seller bears maximum responsibility including import customs clearance, duties, and taxes at destination.',
      },
      {
        question: 'Does this replace a legal sales contract?',
        answer:
          'No. Always write the exact term, named place/port, and edition (e.g., "FCA Singapore Airport, Incoterms® 2020") on invoices and contracts.',
      },
    ],
    relatedSlugs: [
      'shipping-documentation-checklist-generator',
      'customs-duty-calculator',
      'import-duty-calculator',
      'international-shipping-cost-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['International Shipping', 'Customs and Duties', 'Logistics Planning', 'Freight Calculators'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Multimodal'],
    toolType: 'Checkers',
    packageTypes: ['Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['ICC 2020'],
    supportsCurrency: false,
    keywords: ['incoterms', 'fob', 'cif', 'ddp', 'exw', 'fca', 'dap', 'dpu', 'cfr', 'cip', 'cpt', 'fas', 'trade terms'],
    addedOrder: 29,
    dateAdded: '2026-12-18',
    howToUse: [
      'Filter Incoterms by All Modes or Sea / Inland Waterway Only.',
      'Select any of the 11 terms (EXW through DDP) to view its full summary.',
      'Review the Seller vs. Buyer matrix covering export clearance, freight, insurance, risk transfer, unloading, and import duties.',
    ],
    limitations: [
      'Provides summary guidance only; does not determine payment terms, title transfer, or legal dispute remedies.',
      'Verify exact contractual obligations against official ICC Incoterms® 2020 publications.',
    ],
  },
  {
    id: 'shipping-documentation-checklist',
    slug: 'shipping-documentation-checklist-generator',
    name: 'Shipping Documentation Checklist Generator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'ClipboardCheck',
    description:
      'Generate an interactive, printable pre-dispatch document checklist tailored to domestic vs. international shipments, transport mode, cargo type, and Incoterm.',
    intro:
      'Avoid port holds, customs delays, and missing paperwork by building a clean printable checklist for air, sea, road, or courier shipments.',
    seoTitle: 'Shipping Documentation Checklist Generator – Export & Dispatch Tool | RajShippingBox',
    seoDescription:
      'Build a printable shipping documentation checklist for domestic or international air, sea, road, and courier shipments including customs and hazmat docs.',
    formula: 'Dynamic Rules Checklist + Local Print View (100% Client-Side)',
    formulaNote:
      'Covers standard global shipping documents. Confirm country-specific permits, inspections, or phytosanitary certificates with your broker.',
    explanation: [
      'Missing a commercial invoice signature, accurate HS code, packing list, or dangerous goods declaration can freeze shipments at origin or destination customs.',
      'Select your shipment scope, transport mode, whether goods are commercial or fragile/hazardous, tick off items as you prepare them, and print the checklist cleanly.',
    ],
    example: {
      scenario: 'International sea export shipment of commercial goods under CIF terms.',
      inputs: ['Scope: International Export', 'Mode: Sea Freight', 'Type: Commercial Sale', 'Flags: Palletized Wood'],
      steps: [
        'Generates core export docs: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin',
        'Adds mode/flag docs: Insurance Certificate, ISPM-15 Heat-Treatment Certificate for wooden pallets, VGM Declaration',
      ],
      result: 'Interactive printable pre-dispatch checklist with progress tracker',
    },
    faqs: [
      {
        question: 'Is my shipment reference or checklist uploaded anywhere?',
        answer:
          'No. Everything executes locally in your browser memory with zero server transmission.',
      },
      {
        question: 'Does this cover every country’s restricted product permits?',
        answer:
          'No. Food, pharmaceuticals, batteries, dual-use goods, and textiles may require extra agency permits. Confirm specific import rules with your destination customs broker.',
      },
      {
        question: 'Can I print a clean copy for my warehouse dispatch team?',
        answer:
          'Yes. Click Print Checklist to print strictly the formatted checklist without navigation or ads.',
      },
    ],
    relatedSlugs: [
      'incoterms-reference-helper',
      'shipping-label-generator',
      'customs-duty-calculator',
      'international-shipping-cost-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['International Shipping', 'Logistics Planning', 'Customs and Duties', 'Warehouse Tools'],
    transportModes: ['Air', 'Sea', 'Road', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Generators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['Checklist'],
    supportsCurrency: false,
    keywords: ['checklist', 'documents', 'commercial invoice', 'packing list', 'bill of lading', 'awb', 'export docs', 'customs papers'],
    addedOrder: 30,
    dateAdded: '2026-12-18',
    howToUse: [
      'Enter an optional shipment reference title.',
      'Choose Domestic or International, transport mode, and cargo flags (commercial, insured, wooden pallets, hazardous/battery, fragile).',
      'Check off completed documents as you assemble your dispatch packet.',
      'Click Print Checklist for a clean warehouse-ready printout.',
    ],
    limitations: [
      'General best-practice checklist; does not replace licensed customs broker verification.',
      'Does not generate official signed invoices, Bills of Lading, or Air Waybills.',
    ],
  },
  {
    id: 'shipping-rate-comparison',
    slug: 'shipping-rate-comparison-calculator',
    name: 'Shipping Rate Comparison Calculator',
    category: 'shipping-tools',
    categoryTag: 'SHIPPING',
    featured: false,
    icon: 'GitCompare',
    description:
      'Compare up to 4 carrier or forwarder quotes side by side—factoring base rate, fuel surcharge, handling, insurance, taxes, and transit days.',
    intro:
      'Spot the true lowest landed shipping quote and best cost-vs-speed option by normalizing multiple carrier offers into one clean comparison table.',
    seoTitle: 'Shipping Rate Comparison Calculator – Compare Carrier Quotes | RajShippingBox',
    seoDescription:
      'Compare up to 4 shipping or courier quotes side by side including base charge, fuel surcharge, handling, insurance, and estimated transit days.',
    formula: 'Total Quote = Base Freight + Fuel Surcharge + Handling + Insurance + Duties/Other Fees',
    formulaNote:
      'All quotes are user-entered from your actual carrier rate cards or forwarder offers—zero fabricated carrier prices.',
    explanation: [
      'A carrier offering the lowest base freight charge is not always the cheapest overall once fuel surcharges, residential fees, pickup charges, and handling extras are added.',
      'Enter up to four quotes with identical currency, compare true total cost, transit days, cost savings versus the highest quote, and highlight the lowest-cost and fastest options automatically.',
    ],
    example: {
      scenario: 'Comparing two courier quotes for an international parcel.',
      inputs: ['Carrier A: $42 base + 12% fuel + $6 handling (4 days)', 'Carrier B: $48 base + 0% fuel + $0 handling (3 days)'],
      steps: [
        'Carrier A Total = $42 + $5.04 + $6 = $53.04',
        'Carrier B Total = $48.00',
      ],
      result: 'Carrier B wins both price ($5.04 cheaper) and speed (1 day faster)',
    },
    faqs: [
      {
        question: 'Does this pull live rates from DHL, FedEx, UPS, or local couriers?',
        answer:
          'No. Live carrier quotes depend on your exact account discounts and pickup lane. Enter quotes you receive to compare them apples-to-apples.',
      },
      {
        question: 'How should I handle quotes in different currencies?',
        answer:
          'Convert all quotes into one common currency first using our Currency Conversion Calculator before comparing.',
      },
      {
        question: 'Can I compare 2, 3, or 4 quotes?',
        answer:
          'Yes. You can add or remove rows between 2 and 4 carrier options anytime.',
      },
    ],
    relatedSlugs: [
      'shipping-cost-calculator',
      'express-shipping-cost-calculator',
      'freight-cost-calculator',
      'currency-conversion-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Courier Tools', 'Shipping Cost', 'Freight Calculators', 'International Shipping'],
    transportModes: ['Road', 'Air', 'Sea', 'Rail', 'Courier', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Documents', 'Small Parcels', 'Large Packages', 'Boxes', 'Pallets', 'Cargo'],
    supportedUnits: ['Quotes'],
    supportsCurrency: true,
    keywords: ['compare rates', 'quote comparison', 'carrier comparison', 'cheapest shipping', 'side by side', 'best courier'],
    addedOrder: 31,
    dateAdded: '2026-12-18',
    howToUse: [
      'Choose a single common currency for all carrier offers.',
      'Enter label/carrier name, base freight, fuel %, handling fee, insurance/other fees, and transit days for each quote.',
      'Review the ranked total table identifying Lowest Total Cost, Fastest Transit, and exact savings vs. the highest quote.',
    ],
    limitations: [
      'All quotes must be entered in the same currency for accurate comparison.',
      'Does not evaluate hidden carrier SLA terms, claims reputation, or remote-area exclusions.',
    ],
  },
  {
    id: 'order-fulfillment-cost',
    slug: 'order-fulfillment-cost-calculator',
    name: 'Order Fulfillment Cost Calculator',
    category: 'planning-labels',
    categoryTag: 'PLANNING',
    featured: false,
    icon: 'PackageCheck',
    description:
      'Calculate total e-commerce pick, pack, packaging, shipping, storage allocation, and returns allowance cost per order and across monthly order volume.',
    intro:
      'Audit complete DTC or 3PL order fulfillment unit economics to protect product margins across pick-and-pack labor, cartons, postage, storage, and reverse logistics.',
    seoTitle: 'Order Fulfillment Cost Calculator – E-Commerce Cost per Order | RajShippingBox',
    seoDescription:
      'Calculate total e-commerce order fulfillment cost per order and monthly spend including pick/pack, packaging, shipping, storage, and returns.',
    formula: 'Total Fulfillment Cost / Order = Pick & Pack + Additional Items + Packaging + Shipping + Storage + Returns Allowance',
    formulaNote:
      'Displays both single-order unit economics and monthly aggregate spend across your entered order volume.',
    explanation: [
      'Profitable e-commerce scaling requires knowing every expense between receiving a customer order and delivering it safely. Often overlooked costs include extra-item pick fees, corrugated boxes, void fill, allocated storage, and return shipping.',
      'Enter your average cost components and monthly order volume to reveal exact cost per order, percentage share of each cost line, and optional percentage of average order value (AOV).',
    ],
    example: {
      scenario: 'E-commerce brand fulfilling 500 orders/month averaging 2 items/order and $65 AOV.',
      inputs: ['Pick/Pack: $2.10 + $0.45 extra item', 'Packaging: $1.25', 'Shipping: $6.40', 'Storage: $0.60', 'Returns Allowance: $0.90', 'Volume: 500 orders'],
      steps: [
        'Total per Order = $2.10 + $0.45 + $1.25 + $6.40 + $0.60 + $0.90 = $11.70',
        'Monthly Fulfillment Spend = $11.70 × 500 = $5,850.00',
        'Share of $65 AOV = 18.0%',
      ],
      result: '$11.70 per order · $5,850.00/month (18.0% of AOV)',
    },
    faqs: [
      {
        question: 'How should I estimate my per-order returns allowance?',
        answer:
          'Multiply your return rate percentage by the average processing and reverse-shipping cost per returned order (e.g., 10% return rate × $9 = $0.90 allowance/order).',
      },
      {
        question: 'Can I use this for both in-house and 3PL fulfillment?',
        answer:
          'Yes. For in-house teams, enter allocated warehouse staff wages and rent; for 3PL users, enter the billed pick/pack and storage fees from your invoice.',
      },
      {
        question: 'How does this differ from the Shipping Profit Calculator?',
        answer:
          'Shipping Profit compares shipping revenue charged against shipping costs, while Order Fulfillment Cost tracks total end-to-end fulfillment expense including picking, storage, and returns.',
      },
    ],
    relatedSlugs: [
      'shipping-profit-calculator',
      'warehouse-storage-cost-calculator',
      'inventory-holding-cost-calculator',
      'packaging-size-calculator',
    ],
    status: 'published',
    countries: ALL_COUNTRY_SLUGS,
    filterCategories: ['Warehouse Tools', 'Logistics Planning', 'Shipping Cost', 'Parcel Calculators'],
    transportModes: ['Courier', 'Road', 'Air', 'Multimodal'],
    toolType: 'Calculators',
    packageTypes: ['Small Parcels', 'Large Packages', 'Boxes'],
    supportedUnits: ['Orders', 'AOV %'],
    supportsCurrency: true,
    keywords: ['fulfillment', 'pick and pack', 'ecommerce', 'cost per order', '3pl fee', 'dtc logistics', 'returns cost'],
    addedOrder: 32,
    dateAdded: '2026-12-18',
    howToUse: [
      'Select currency, monthly order volume, average items per order, and optional AOV.',
      'Enter base pick-and-pack fee, extra-item fee, packaging materials, carrier shipping cost, storage allocation, and returns allowance.',
      'Click Calculate to inspect total cost per order, monthly total, and AOV share breakdown.',
    ],
    limitations: [
      'Uses blended average costs per order; oversized or multi-box orders may incur higher actual carrier charges.',
      'Does not include payment gateway fees or customer acquisition costs.',
    ],
  },
];
