import type { ArticleDefinition } from './articles';

export const ARTICLES_PART_1: ArticleDefinition[] = [
  {
    id: 1,
    slug: 'what-is-shipping-and-how-does-it-work',
    title: 'What Is Shipping and How Does It Work?',
    category: 'Shipping Basics',
    readMinutes: 6,
    summary:
      'A practical breakdown of how modern shipping moves goods from seller to buyer across parcel couriers, trucking, air cargo, and ocean freight networks.',
    seoTitle: 'What Is Shipping and How Does It Work? Complete Guide | RajShippingBox',
    seoDescription:
      'Learn what shipping is, how parcels and freight move from pickup to final delivery, and which stages determine transit time and cost.',
    sections: [
      {
        h2: 'What Does Shipping Mean in Modern Logistics?',
        paragraphs: [
          'Shipping is the organized movement of physical goods from an origin point—such as a factory, warehouse, or retail store—to a destination address. Although the word originally referred to cargo carried by ocean vessels, today it covers every transport mode including road trucks, rail wagons, cargo aircraft, and last-mile delivery vans.',
          'Whether you send a single 500-gram e-commerce parcel or a 40-foot steel container of industrial components, shipping relies on standardized packaging, accurate labeling, transport contracts, and sorting hubs.',
        ],
      },
      {
        h2: 'The Core Stages of the Shipping Lifecycle',
        paragraphs: [
          'Most domestic and international shipments pass through five predictable stages:',
        ],
        subSections: [
          {
            h3: '1. Order Preparation, Packing, and Labeling',
            body: 'The shipper measures the item, selects protective packaging, weighs the sealed carton, and attaches a legible shipping label containing sender, recipient, and carrier routing details.',
          },
          {
            h3: '2. Pickup or Drop-Off (First Mile)',
            body: 'A courier van or freight truck collects the cargo from the shipper’s dock or retail counter and transports it to an origin sorting depot or port consolidation warehouse.',
          },
          {
            h3: '3. Linehaul Transport (Middle Mile)',
            body: 'Consolidated parcels and freight travel long distance between major hubs via highway linehaul trucks, rail, air cargo flights, or container vessels. For international goods, export and import customs clearance happen at this stage.',
          },
          {
            h3: '4. Destination Sorting and Final-Mile Delivery',
            body: 'Upon reaching the destination city or port, shipments are sorted by postal code and handed to local delivery vehicles that complete door-to-door handover and proof of delivery.',
          },
        ],
      },
      {
        h2: 'Key Players Behind Every Shipment',
        paragraphs: [
          'Small parcels typically involve a single integrated courier network, whereas commercial freight may involve freight forwarders, customs brokers, port terminal operators, and marine insurers working together under agreed trade terms (Incoterms).',
        ],
      },
    ],
    exampleNote:
      'Practical Example: An online merchant ships a 3 kg carton measuring 40 × 30 × 20 cm. Even before booking, checking chargeable weight (4.8 kg volumetric at divisor 5000 vs 3 kg scale weight) prevents billing surprises.',
    relatedToolSlugs: ['shipping-cost-calculator', 'volumetric-weight-calculator', 'delivery-date-estimator'],
    relatedArticleSlugs: ['types-of-shipping-methods-explained', 'domestic-vs-international-shipping', 'how-to-calculate-shipping-costs'],
    faqs: [
      {
        question: 'What is the difference between shipping and logistics?',
        answer:
          'Shipping focuses specifically on transporting goods from origin to destination. Logistics is broader and includes inventory management, warehousing, packaging, customs compliance, transport planning, and returns.',
      },
      {
        question: 'Why do shipping prices depend on box size as well as weight?',
        answer:
          'Trucks, cargo planes, and containers have limited space. Carriers compare actual scale weight with volumetric weight and bill whichever is higher.',
      },
    ],
  },
  {
    id: 2,
    slug: 'types-of-shipping-methods-explained',
    title: 'Types of Shipping Methods Explained',
    category: 'Shipping Basics',
    readMinutes: 7,
    summary:
      'Compare courier parcel, ground trucking, air freight, sea freight (FCL & LCL), rail, and intermodal shipping to choose the best fit for your cargo.',
    seoTitle: 'Types of Shipping Methods Explained – Road, Air, Sea & Rail | RajShippingBox',
    seoDescription:
      'Understand every major shipping method including express courier, road LTL/FTL, air cargo, ocean FCL/LCL, and intermodal freight.',
    sections: [
      {
        h2: 'Choosing the Right Transport Mode',
        paragraphs: [
          'Selecting a shipping method is a direct balance among transit speed, budget, cargo volume, fragility, and distance. No single shipping method wins for every scenario—urgent documents need air express, while 18 pallets of seasonal furniture belong in an ocean container.',
        ],
      },
      {
        h2: 'Primary Shipping Methods Compared',
        paragraphs: [
          'Below are the main commercial and retail transport modes used worldwide:',
        ],
        subSections: [
          {
            h3: 'Parcel & Express Courier Shipping',
            body: 'Designed for smaller boxes and envelopes (generally under 30–70 kg per piece). Express couriers offer door-to-door pickup, barcode tracking, and bundled customs brokerage for cross-border orders.',
          },
          {
            h3: 'Road Freight (LTL and FTL)',
            body: 'Less-than-Truckload (LTL) combines multiple shippers’ pallets on one trailer, while Full Truckload (FTL) reserves the entire vehicle for a single shipper with fewer stops and lower handling risk.',
          },
          {
            h3: 'Air Freight',
            body: 'Fastest option for long-distance commercial cargo over 100 kg. Priced strictly on chargeable weight (commonly 1 CBM = 166.67 kg), making it ideal for high-value, perishable, or time-sensitive stock.',
          },
          {
            h3: 'Sea / Ocean Freight (LCL and FCL)',
            body: 'The backbone of international trade for heavy or bulky shipments. LCL shares container space billed by CBM or metric tonne (W/M), while FCL reserves a 20ft or 40ft container exclusively.',
          },
          {
            h3: 'Rail & Intermodal Freight',
            body: 'Moves standardized containers seamlessly between ocean vessels, freight trains, and local trucks without unloading cargo from the container itself.',
          },
        ],
      },
    ],
    relatedToolSlugs: ['freight-cost-calculator', 'shipping-cost-calculator', 'cbm-calculator'],
    relatedArticleSlugs: ['air-freight-vs-sea-freight', 'what-is-freight-shipping', 'what-is-courier-shipping'],
    faqs: [
      {
        question: 'Which shipping method is usually the lowest cost per kilogram?',
        answer:
          'For large international volumes where longer transit times are acceptable, ocean freight (especially Full Container Load) generally provides the lowest cost per kilogram or cubic metre.',
      },
    ],
  },
  {
    id: 3,
    slug: 'domestic-vs-international-shipping',
    title: 'Domestic vs International Shipping',
    category: 'Shipping Basics',
    readMinutes: 6,
    summary:
      'Discover the operational, documentation, cost, and timeline differences between shipping inside one country and exporting across international borders.',
    seoTitle: 'Domestic vs International Shipping – Key Differences Explained | RajShippingBox',
    seoDescription:
      'Compare domestic and international shipping across customs clearance, paperwork, packaging durability, transit timelines, and total landed cost.',
    sections: [
      {
        h2: 'What Separates Domestic from Cross-Border Shipping?',
        paragraphs: [
          'Domestic shipping moves goods entirely within a single country’s borders and customs territory. International shipping crosses one or more national borders, introducing export controls, import customs clearance, tariff classification, and multi-carrier handoffs.',
        ],
      },
      {
        h2: 'Five Major Differences Shippers Must Plan For',
        paragraphs: [
          'Understanding these operational differences prevents stuck parcels and surprise bills:',
        ],
        subSections: [
          {
            h3: '1. Documentation & Customs Compliance',
            body: 'Domestic parcels usually need only a shipping label and optional GST/tax invoice. International shipments require a Commercial Invoice, Packing List, HS tariff codes, and either an Air Waybill or Bill of Lading.',
          },
          {
            h3: '2. Duties, Taxes, and Landed Cost',
            body: 'Cross-border buyers or sellers (depending on Incoterms such as DAP vs DDP) must pay destination customs duty, import VAT/GST, and brokerage fees.',
          },
          {
            h3: '3. Transit Time Variability',
            body: 'Domestic networks have predictable regional hubs. International transit must pass export screening, flight or vessel schedules, transshipment ports, and destination customs inspections.',
          },
          {
            h3: '4. Packaging Strength',
            body: 'International cartons experience more transfer touchpoints, humidity changes, and stacking pressure, requiring double-wall corrugated boxes and stronger taping.',
          },
          {
            h3: '5. Restricted & Prohibited Goods',
            body: 'Items that ship easily domestically—such as lithium batteries, liquids, cosmetics, or wood packaging—often face strict international IATA or phytosanitary regulations.',
          },
        ],
      },
    ],
    relatedToolSlugs: ['international-shipping-cost-calculator', 'import-duty-calculator', 'customs-duty-calculator'],
    relatedArticleSlugs: ['international-shipping-process-explained', 'shipping-documents-checklist', 'how-to-calculate-import-costs'],
  },
  {
    id: 4,
    slug: 'how-to-calculate-shipping-costs',
    title: 'How to Calculate Shipping Costs',
    category: 'Shipping Basics',
    readMinutes: 7,
    summary:
      'Step-by-step instructions to measure cartons, compute volumetric and chargeable weight, factor in fuel surcharges, and estimate total shipping cost accurately.',
    seoTitle: 'How to Calculate Shipping Costs – Step-by-Step Formula Guide | RajShippingBox',
    seoDescription:
      'Learn how to calculate shipping costs step by step using box dimensions, actual weight, chargeable weight, carrier rates, and surcharges.',
    sections: [
      {
        h2: 'Why Accurate Cost Estimation Protects Your Margin',
        paragraphs: [
          'Underestimating shipping expenses eats directly into product profits, while overcharging customers at checkout leads to abandoned carts. Calculating shipping costs systematically lets you quote confidently and audit carrier invoices.',
        ],
      },
      {
        h2: 'Step-by-Step Shipping Cost Calculation Process',
        paragraphs: [
          'Follow these five steps whenever you price a shipment:',
        ],
        bullets: [
          'Step 1 – Weigh the packed box (Gross Weight): Include product, cushioning, outer carton, and labels.',
          'Step 2 – Measure outer dimensions: Record Length, Width, and Height at the widest points in cm or inches.',
          'Step 3 – Calculate Volumetric Weight: Multiply L × W × H and divide by your carrier’s divisor (commonly 5000 for courier or 6000 for air freight).',
          'Step 4 – Find Chargeable Weight: Compare Actual Weight and Volumetric Weight; take whichever number is larger.',
          'Step 5 – Apply Rate & Surcharges: Multiply Chargeable Weight by your quoted rate per kg/lb, then add fuel surcharge, residential/remote area fees, and optional insurance.',
        ],
      },
      {
        h2: 'Common Hidden Surcharges to Watch',
        paragraphs: [
          'Base rate cards rarely tell the full story. Always ask carriers about Fuel Surcharges (FSC/BAF), Residential Delivery Fees, Oversize/Irregular Package Fees, Remote Area Surcharges, and Cash-on-Delivery (COD) handling charges.',
        ],
      },
    ],
    exampleNote:
      'Worked Example: A 4 kg box measuring 45 × 35 × 30 cm has a volumetric weight of (45×35×30) ÷ 5000 = 9.45 kg. At $3.50/kg with 10% fuel surcharge and $4 handling, the estimated cost is (9.45 × $3.50) + $3.31 + $4.00 = $40.39.',
    relatedToolSlugs: ['shipping-cost-calculator', 'chargeable-weight-calculator', 'shipping-profit-calculator'],
    relatedArticleSlugs: ['what-is-volumetric-weight', 'what-is-chargeable-weight', 'how-to-reduce-shipping-costs'],
  },
  {
    id: 5,
    slug: 'what-is-volumetric-weight',
    title: 'What Is Volumetric Weight?',
    category: 'Shipping Basics',
    readMinutes: 6,
    summary:
      'Understand why couriers and airlines use volumetric (dimensional) weight, how the divisor formula works, and practical ways to reduce oversized carton billing.',
    seoTitle: 'What Is Volumetric Weight? Formula, Divisors & Examples | RajShippingBox',
    seoDescription:
      'Learn what volumetric weight (DIM weight) is in shipping, how to calculate it using 5000, 6000, or 139 divisors, and how to lower dimensional weight charges.',
    sections: [
      {
        h2: 'The Space-vs-Weight Problem in Transport',
        paragraphs: [
          'Imagine loading a cargo airplane exclusively with boxes of pillows or empty plastic bottles. The cargo cabin would run out of physical volume long before the aircraft reached its maximum takeoff weight limit. Volumetric weight (also known as dimensional weight or DIM weight) solves this problem by pricing cargo based on the space it occupies.',
        ],
      },
      {
        h2: 'Standard Volumetric Weight Formulas',
        paragraphs: [
          'The metric formula multiplies the three external box dimensions in centimetres and divides by a carrier-defined volumetric divisor:',
        ],
        bullets: [
          'Metric Formula: Volumetric Weight (kg) = (Length cm × Width cm × Height cm) ÷ Divisor',
          'Common Express Courier Divisor: 5000 (equivalent to 200 kg per CBM)',
          'Standard IATA Air Freight Divisor: 6000 (equivalent to 166.67 kg per CBM)',
          'Regional Surface / Road Divisor: Often 4000 or 4500 depending on carrier',
          'Imperial Formula: DIM Weight (lb) = (Length in × Width in × Height in) ÷ 139 (or 166)',
        ],
      },
      {
        h2: 'How to Reduce Volumetric Weight Immediately',
        paragraphs: [
          'Trim empty headspace inside cartons, use custom-fitted boxes or poly mailers for non-fragile textiles, ship flat-pack furniture disassembled, and double-check external measurements before sealing.',
        ],
      },
    ],
    relatedToolSlugs: ['volumetric-weight-calculator', 'chargeable-weight-calculator', 'packaging-size-calculator'],
    relatedArticleSlugs: ['what-is-chargeable-weight', 'how-to-pack-items-for-shipping', 'how-to-reduce-shipping-costs'],
    faqs: [
      {
        question: 'Does a smaller volumetric divisor make shipping more expensive?',
        answer:
          'Yes. Because you divide box volume by the divisor, a smaller divisor (such as 4000 or 5000) produces a larger volumetric weight than a bigger divisor (such as 6000).',
      },
    ],
  },
  {
    id: 6,
    slug: 'what-is-chargeable-weight',
    title: 'What Is Chargeable Weight?',
    category: 'Shipping Basics',
    readMinutes: 5,
    summary:
      'Learn how carriers determine chargeable weight by comparing gross scale weight against volumetric weight across parcels, air freight, and ocean LCL.',
    seoTitle: 'What Is Chargeable Weight in Shipping? Complete Explanation | RajShippingBox',
    seoDescription:
      'Understand chargeable weight, how actual weight and volumetric weight are compared, and how rounding rules work across air, courier, and LCL shipments.',
    sections: [
      {
        h2: 'Definition of Chargeable Weight',
        paragraphs: [
          'Chargeable weight is the final weight value on which a shipping carrier calculates your freight or courier invoice. Across parcel networks and air cargo, carriers calculate both your shipment’s Actual Gross Weight and its Volumetric Weight—and bill whichever figure is greater.',
        ],
      },
      {
        h2: 'How Chargeable Weight Works Across Modes',
        paragraphs: [
          'Each transport mode applies the "greater of weight or volume" rule with its own conversion standard:',
        ],
        subSections: [
          {
            h3: 'Express Courier (Divisor 5000)',
            body: 'A carton weighing 5 kg with volumetric weight of 8.2 kg has a chargeable weight of 8.2 kg—often rounded up to 8.5 kg if the carrier bills in 0.5 kg increments.',
          },
          {
            h3: 'Commercial Air Freight (1 CBM = 166.67 kg)',
            body: 'If a pallet measures 1.5 CBM (250 kg volumetric) and weighs 310 kg gross, the airline bills 310 kg chargeable weight because actual weight is higher.',
          },
          {
            h3: 'Ocean LCL Freight (W/M: 1 CBM = 1,000 kg)',
            body: 'Ocean consolidators compare total cubic metres against metric tonnes. A shipment of 2.4 CBM weighing 1,200 kg (1.2 MT) is billed as 2.4 Revenue Tons (W/M).',
          },
        ],
      },
    ],
    relatedToolSlugs: ['chargeable-weight-calculator', 'volumetric-weight-calculator', 'freight-cost-calculator'],
    relatedArticleSlugs: ['what-is-volumetric-weight', 'how-to-calculate-cbm-for-shipping', 'how-to-calculate-shipping-costs'],
  },
  {
    id: 7,
    slug: 'how-to-calculate-cbm-for-shipping',
    title: 'How to Calculate CBM for Shipping',
    category: 'Freight & Containers',
    readMinutes: 6,
    summary:
      'Master Cubic Metre (CBM) calculations from centimetres, metres, millimetres, and inches for LCL ocean freight, air cargo, and container space planning.',
    seoTitle: 'How to Calculate CBM for Shipping – Formulas & Chart | RajShippingBox',
    seoDescription:
      'Learn how to calculate CBM (Cubic Metres) for single and multi-box shipments in cm, m, mm, and inches, plus container capacity reference.',
    sections: [
      {
        h2: 'What Is CBM in Freight Shipping?',
        paragraphs: [
          'CBM stands for Cubic Metre (m³)—the volume of a cube measuring 1 metre long by 1 metre wide by 1 metre high. International sea and air freight forwarders rely on CBM to calculate container space utilization and Less-than-Container-Load (LCL) freight charges.',
        ],
      },
      {
        h2: 'CBM Formulas for Every Measurement Unit',
        paragraphs: [
          'Convert your carton dimensions into metres first, or use these direct shortcuts:',
        ],
        bullets: [
          'From Metres: CBM = Length (m) × Width (m) × Height (m)',
          'From Centimetres: CBM = (Length cm × Width cm × Height cm) ÷ 1,000,000',
          'From Millimetres: CBM = (Length mm × Width mm × Height mm) ÷ 1,000,000,000',
          'From Inches: CBM = (Length in × Width in × Height in) ÷ 61,023.744',
          'Multi-Carton Shipments: Multiply single-box CBM by carton quantity, then sum each unique carton size.',
        ],
      },
      {
        h2: 'Practical Usable Container CBM Benchmarks',
        paragraphs: [
          'While theoretical interior volume of a 20ft container is ~33.2 CBM, irregular carton edges and pallets mean practical usable capacity is typically 25–28 CBM for a 20ft container, 55–58 CBM for a 40ft Standard, and 65–68 CBM for a 40ft High Cube.',
        ],
      },
    ],
    exampleNote:
      'Example: 15 boxes measuring 50 × 40 × 40 cm each. Single box = (50×40×40) ÷ 1,000,000 = 0.08 CBM. Total shipment = 0.08 × 15 = 1.20 CBM.',
    relatedToolSlugs: ['cbm-calculator', 'container-loading-calculator', 'freight-cost-calculator'],
    relatedArticleSlugs: ['20ft-vs-40ft-shipping-containers', 'how-to-calculate-container-capacity', 'air-freight-vs-sea-freight'],
  },
  {
    id: 8,
    slug: 'what-is-freight-shipping',
    title: 'What Is Freight Shipping?',
    category: 'Freight & Containers',
    readMinutes: 6,
    summary:
      'Learn how commercial freight shipping works for heavy, oversized, and palletized cargo across LTL, FTL, air cargo, and ocean container networks.',
    seoTitle: 'What Is Freight Shipping? LTL, FTL, Air & Sea Guide | RajShippingBox',
    seoDescription:
      'Understand what freight shipping is, when cargo transitions from parcel to freight, and how palletized LTL, FTL, air, and ocean freight operate.',
    sections: [
      {
        h2: 'When Does a Shipment Become Freight?',
        paragraphs: [
          'Freight shipping refers to the bulk transport of commercial goods, heavy machinery, palletized inventory, or multi-carton loads—generally shipments weighing above 70 kg (150 lb) or exceeding standard parcel courier length limits.',
        ],
      },
      {
        h2: 'Main Freight Categories',
        paragraphs: [
          'Freight operates across road, ocean, air, and rail networks:',
        ],
        bullets: [
          'LTL (Less-than-Truckload): Ideal for 1 to 6 pallets sharing trailer space with other shippers.',
          'FTL (Full Truckload): Dedicated truck carrying a single shipper’s cargo directly from pickup to delivery.',
          'Ocean LCL & FCL: Consolidated or full intermodal container transport across international sea routes.',
          'Air Cargo: Priority palletized or ULD-containerized freight flown aboard freighters or passenger aircraft bellies.',
        ],
      },
      {
        h2: 'Preparing Cargo for Freight Pickup',
        paragraphs: [
          'Freight cargo is usually stacked squarely on heat-treated wooden or plastic pallets (ISPM-15 stamped for international export), corner-protected, stretch-wrapped tightly, and accompanied by a Bill of Lading.',
        ],
      },
    ],
    relatedToolSlugs: ['freight-cost-calculator', 'cbm-calculator', 'cargo-weight-converter'],
    relatedArticleSlugs: ['air-freight-vs-sea-freight', 'how-shipping-containers-work', 'what-is-a-bill-of-lading'],
  },
  {
    id: 9,
    slug: 'air-freight-vs-sea-freight',
    title: 'Air Freight vs Sea Freight',
    category: 'Freight & Containers',
    readMinutes: 7,
    summary:
      'Compare air freight and ocean freight on cost structure, transit speed, cargo suitability, reliability, and environmental footprint to choose wisely.',
    seoTitle: 'Air Freight vs Sea Freight – Complete Comparison Guide | RajShippingBox',
    seoDescription:
      'Compare air freight vs sea freight across pricing, chargeable weight rules, transit speed, reliability, and cargo volume thresholds.',
    sections: [
      {
        h2: 'Two Pillars of International Trade',
        paragraphs: [
          'More than 80% of global merchandise trade by volume moves by sea, while high-value electronics, pharmaceuticals, fashion launches, and urgent spare parts rely heavily on air cargo. Choosing between them depends on unit value, urgency, and shipment density.',
        ],
      },
      {
        h2: 'Head-to-Head Comparison Factors',
        paragraphs: [
          'Evaluate these five practical dimensions before booking:',
        ],
        subSections: [
          {
            h3: 'Cost Structure & Weight Breakpoints',
            body: 'Air freight charges per chargeable kilogram (1 CBM = 166.67 kg). Sea LCL charges per W/M (1 CBM = 1,000 kg) plus fixed port terminal fees. For very small shipments under ~100 kg, fixed sea port charges can sometimes make air competitive; above 200–300 kg or 2+ CBM, ocean freight is dramatically cheaper.',
          },
          {
            h3: 'Transit Speed',
            body: 'Air freight typically clears port-to-port in days rather than weeks, allowing leaner inventory levels and faster cash conversion.',
          },
          {
            h3: 'Cargo Restrictions',
            body: 'Airlines enforce strict IATA Dangerous Goods rules on batteries, aerosols, magnets, and flammable liquids that may travel more readily under IMDG maritime rules.',
          },
          {
            h3: 'Reliability & Schedule Frequency',
            body: 'Daily flights offer quick re-routing if a delay occurs, whereas weekly ocean sailings are more sensitive to port congestion, weather, and vessel rollovers.',
          },
        ],
      },
    ],
    relatedToolSlugs: ['freight-cost-calculator', 'international-shipping-cost-calculator', 'cbm-calculator'],
    relatedArticleSlugs: ['what-is-freight-shipping', 'how-long-does-international-shipping-take', 'how-to-reduce-shipping-costs'],
  },
  {
    id: 10,
    slug: 'how-shipping-containers-work',
    title: 'How Shipping Containers Work',
    category: 'Freight & Containers',
    readMinutes: 6,
    summary:
      'Explore how ISO intermodal steel containers standardized global trade across ships, railcars, and chassis trucks—including dry, reefer, and open-top types.',
    seoTitle: 'How Shipping Containers Work – ISO Intermodal Logistics | RajShippingBox',
    seoDescription:
      'Learn how standardized ISO shipping containers work, including corner twist-locks, TEU sizing, dry vs reefer units, and port crane operations.',
    sections: [
      {
        h2: 'Why Containerization Transformed Global Shipping',
        paragraphs: [
          'Before ISO intermodal containers became standard in the mid-20th century, port workers loaded loose sacks, barrels, and wooden crates by hand over days or weeks. Standardized steel boxes allow gantry cranes to transfer cargo seamlessly between container vessels, flatbed railcars, and highway truck chassis without opening the doors.',
        ],
      },
      {
        h2: 'Key Engineering Features of an ISO Container',
        paragraphs: [
          'Every standard ocean container uses Corten weathering steel walls, heavy marine plywood flooring, weather-tight rubber door gaskets, and eight corner castings engineered to lock securely onto ship deck twist-locks and crane spreaders.',
        ],
      },
      {
        h2: 'Common Container Types',
        paragraphs: [
          'Shippers choose specialized containers depending on commodity needs:',
        ],
        bullets: [
          'Dry Van (Standard & High Cube): General boxed, bagged, and palletized dry merchandise.',
          'Reefer (Refrigerated): Temperature-controlled units for fresh produce, frozen foods, and pharmaceuticals.',
          'Open Top & Flat Rack: Oversized machinery, steel coils, or tall equipment loaded by crane from above.',
          'ISO Tank: Stainless steel vessels inside a 20ft frame for bulk food-grade or industrial liquids.',
        ],
      },
    ],
    relatedToolSlugs: ['container-loading-calculator', 'cbm-calculator', 'freight-cost-calculator'],
    relatedArticleSlugs: ['20ft-vs-40ft-shipping-containers', 'how-to-calculate-container-capacity', 'what-is-a-bill-of-lading'],
  },
];
