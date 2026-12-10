import type { ArticleDefinition } from './articles';

export const ARTICLES_PART_2: ArticleDefinition[] = [
  {
    id: 11,
    slug: '20ft-vs-40ft-shipping-containers',
    title: '20ft vs 40ft Shipping Containers',
    category: 'Freight & Containers',
    readMinutes: 6,
    summary:
      'Compare internal dimensions, usable cubic metres, payload weight limits, and pallet capacity between 20ft Standard, 40ft Standard, and 40ft High Cube containers.',
    seoTitle: '20ft vs 40ft Shipping Containers – Dimensions & Payload Guide | RajShippingBox',
    seoDescription:
      'Compare 20ft vs 40ft and 40ft High Cube shipping containers by internal dimensions, CBM capacity, maximum payload weight, and ideal cargo types.',
    sections: [
      {
        h2: 'Dimensions, Volume, and Payload Side by Side',
        paragraphs: [
          'A frequent mistake among first-time importers is assuming a 40ft container carries twice the weight of a 20ft container. While a 40ft container offers roughly double the floor space and cubic volume, its maximum payload weight is actually slightly lower than a 20ft container because the longer steel structure has a heavier empty (tare) weight.',
        ],
        bullets: [
          '20ft Standard Dry: Approx. 5.89 m × 2.35 m × 2.39 m internal (~33.2 CBM max, ~25–28 CBM usable, ~28,200 kg max payload).',
          '40ft Standard Dry: Approx. 12.03 m × 2.35 m × 2.39 m internal (~67.7 CBM max, ~55–58 CBM usable, ~26,700 kg max payload).',
          '40ft High Cube (HC): Approx. 12.03 m × 2.35 m × 2.69 m internal (~76.3 CBM max, ~65–68 CBM usable, ~26,500 kg max payload).',
        ],
      },
      {
        h2: 'When to Pick a 20ft vs 40ft Container',
        paragraphs: [
          'Choose a 20ft container for heavy, dense commodities—such as granite tiles, metal fasteners, rice, or industrial hardware—that hit weight limits quickly. Choose a 40ft Standard or 40ft High Cube for lighter, bulky goods like garments, furniture, cushions, or boxed consumer electronics where space fills up before weight.',
        ],
      },
    ],
    relatedToolSlugs: ['container-loading-calculator', 'cbm-calculator', 'freight-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-container-capacity', 'how-shipping-containers-work', 'how-to-calculate-cbm-for-shipping'],
  },
  {
    id: 12,
    slug: 'how-to-calculate-container-capacity',
    title: 'How to Calculate Container Capacity',
    category: 'Freight & Containers',
    readMinutes: 6,
    summary:
      'Learn how to estimate carton counts inside a 20ft or 40ft container while accounting for orientation rules, door height clearance, pallets, and weight limits.',
    seoTitle: 'How to Calculate Container Capacity for Cartons & Pallets | RajShippingBox',
    seoDescription:
      'Step-by-step guide to calculating shipping container capacity using internal container dimensions, carton rotations, and payload limits.',
    sections: [
      {
        h2: 'Why Dividing Total CBM Alone Gives the Wrong Answer',
        paragraphs: [
          'Dividing a container’s 33.2 CBM by a box’s CBM only works if you were pouring liquid—not stacking rigid rectangular cartons. Leftover narrow gaps along the walls and roof cannot fit partial boxes, which is why integer axis fitting is essential.',
        ],
      },
      {
        h2: 'The Axis-by-Axis Container Fit Method',
        paragraphs: [
          'To estimate uniform carton capacity accurately:',
        ],
        bullets: [
          'Divide container internal length by carton length and round DOWN to the nearest whole number.',
          'Divide container internal width by carton width and round DOWN.',
          'Divide container internal height by carton height (checking door aperture clearance!) and round DOWN.',
          'Multiply those three whole numbers together, then test rotating the carton 90° on the floor to see if more boxes fit.',
          'Finally, multiply the fitted box count by single-box gross weight and verify it stays safely below container payload and road axle limits.',
        ],
      },
      {
        h2: 'Real-World Stuffing Adjustments',
        paragraphs: [
          'Always leave a small safety buffer (often 5–10%) for cardboard bulge, shrink-wrapped pallets, desiccant packs, airbag dunnage, and manual loading tolerances.',
        ],
      },
    ],
    relatedToolSlugs: ['container-loading-calculator', 'cbm-calculator', 'cargo-weight-converter'],
    relatedArticleSlugs: ['20ft-vs-40ft-shipping-containers', 'how-to-calculate-cbm-for-shipping', 'how-to-pack-items-for-shipping'],
  },
  {
    id: 13,
    slug: 'what-is-courier-shipping',
    title: 'What Is Courier Shipping?',
    category: 'Shipping Basics',
    readMinutes: 5,
    summary:
      'Discover how courier shipping differs from postal mail and commercial freight, including speed, door-to-door tracking, weight slabs, and e-commerce use cases.',
    seoTitle: 'What Is Courier Shipping? Benefits, Pricing & Use Cases | RajShippingBox',
    seoDescription:
      'Understand courier shipping, how express parcel networks work, and how courier rates differ from postal services and commercial freight.',
    sections: [
      {
        h2: 'How Courier Networks Operate',
        paragraphs: [
          'Courier shipping is a door-to-door parcel delivery service operated by private logistics companies that control their own pickup vans, sorting hubs, dedicated aircraft, and last-mile delivery fleets. Unlike traditional national postal networks that hand packages off between country post offices, integrated couriers maintain end-to-end custody and scan-based visibility.',
        ],
      },
      {
        h2: 'Best Fit for Courier Services',
        paragraphs: [
          'Courier shipping excels for e-commerce orders, urgent legal or commercial documents, product samples, and lightweight cross-border shipments requiring predictable speed and automated customs filing.',
        ],
      },
    ],
    relatedToolSlugs: ['courier-rate-calculator', 'shipping-cost-calculator', 'tracking-number-organizer'],
    relatedArticleSlugs: ['types-of-shipping-methods-explained', 'how-to-choose-a-shipping-company', 'ecommerce-shipping-guide-for-beginners'],
  },
  {
    id: 14,
    slug: 'how-to-choose-a-shipping-company',
    title: 'How to Choose a Shipping Company',
    category: 'E-commerce & Business',
    readMinutes: 6,
    summary:
      'A practical vendor evaluation checklist covering lane coverage, transparent surcharge tables, claims handling, volumetric divisors, and customer support.',
    seoTitle: 'How to Choose a Shipping Company – Practical Evaluation Guide | RajShippingBox',
    seoDescription:
      'Learn how to compare and select the right courier or freight forwarder by evaluating rate transparency, transit reliability, divisors, and claims policies.',
    sections: [
      {
        h2: 'Look Beyond the Headline Per-Kilogram Rate',
        paragraphs: [
          'The cheapest headline freight quote frequently becomes the most expensive invoice once hidden destination terminal fees, steep volumetric divisors, or poor claims support appear. Evaluate carriers on total landed cost and operational reliability.',
        ],
      },
      {
        h2: 'Six Criteria to Compare Before Signing a Shipping Account',
        paragraphs: [
          'Review every prospective courier or freight forwarder against these benchmarks:',
        ],
        bullets: [
          'Route & Lane Specialization: Verify they have strong daily volume and clearance staff in your specific origin-destination corridor.',
          'Volumetric Divisor & Rounding Rules: Compare divisor (5000 vs 6000) and billing steps (0.5 kg vs 1 kg).',
          'Full Surcharge Disclosure: Request a complete list of fuel, residential, remote-area, peak-season, and customs brokerage fees.',
          'Transit Consistency & Tracking Quality: Check scan frequency and proactive exception notifications.',
          'Insurance & Claims Process: Review declared-value coverage terms and documentation required if damage occurs.',
          'Scalable Integration & Support: Ensure responsive account support when a shipment is held in customs or misrouted.',
        ],
      },
    ],
    relatedToolSlugs: ['shipping-cost-calculator', 'courier-rate-calculator', 'shipping-profit-calculator'],
    relatedArticleSlugs: ['shipping-cost-factors-for-businesses', 'how-to-reduce-shipping-costs', 'common-shipping-delays-and-their-causes'],
  },
  {
    id: 15,
    slug: 'international-shipping-process-explained',
    title: 'International Shipping Process Explained',
    category: 'Customs & Compliance',
    readMinutes: 7,
    summary:
      'Follow an export shipment step by step from booking, Incoterms agreement, export clearance, main carriage, and import customs to final warehouse delivery.',
    seoTitle: 'International Shipping Process Explained – 7 Step Workflow | RajShippingBox',
    seoDescription:
      'Understand the complete 7-step international shipping workflow from export haulage and customs clearance to ocean/air carriage and import release.',
    sections: [
      {
        h2: 'The Seven Steps of Cross-Border Logistics',
        paragraphs: [
          'International commercial shipments follow a structured sequence governed by agreed Incoterms (such as EXW, FOB, CIF, DAP, or DDP) that define exactly where seller responsibility ends and buyer responsibility begins.',
        ],
        subSections: [
          {
            h3: '1. Booking & Export Packaging',
            body: 'Seller confirms dimensions, weight, HS codes, and ready date, then prepares export-grade cartons or ISPM-15 treated pallets.',
          },
          {
            h3: '2. Export Haulage',
            body: 'Cargo moves from the supplier’s factory or warehouse to the origin airport, seaport, or container freight station (CFS).',
          },
          {
            h3: '3. Export Customs Clearance & Origin Handling',
            body: 'Export declarations are filed using the Commercial Invoice and Packing List, and cargo passes security screening before loading.',
          },
          {
            h3: '4. Main International Carriage',
            body: 'Goods travel aboard the vessel or cargo aircraft under a Bill of Lading or Air Waybill.',
          },
          {
            h3: '5. Import Customs Clearance',
            body: 'The importer or customs broker submits entry documents, HS classifications, and pays assessed import duties and VAT/GST.',
          },
          {
            h3: '6. Destination Terminal Handling & Final Haulage',
            body: 'Once customs releases the shipment, terminal charges are settled and local trucks deliver the cargo to the consignee’s warehouse.',
          },
        ],
      },
    ],
    relatedToolSlugs: ['international-shipping-cost-calculator', 'import-duty-calculator', 'delivery-date-estimator'],
    relatedArticleSlugs: ['shipping-documents-checklist', 'domestic-vs-international-shipping', 'what-are-customs-duties'],
  },
  {
    id: 16,
    slug: 'what-are-customs-duties',
    title: 'What Are Customs Duties?',
    category: 'Customs & Compliance',
    readMinutes: 6,
    summary:
      'Learn what customs duties are, how Harmonized System (HS) codes determine tariff rates, and how valuation methods like CIF and FOB affect what you pay.',
    seoTitle: 'What Are Customs Duties? HS Codes & Valuation Explained | RajShippingBox',
    seoDescription:
      'Understand what customs duties are, how governments calculate tariffs using HS codes and CIF/FOB values, and why origin certificates matter.',
    sections: [
      {
        h2: 'Purpose and Mechanism of Customs Duties',
        paragraphs: [
          'Customs duties are border taxes imposed by national governments on goods imported into (and occasionally exported from) their customs territory. Governments use duties both to generate public revenue and to regulate domestic trade policy.',
        ],
      },
      {
        h2: 'What Determines Your Customs Duty Rate?',
        paragraphs: [
          'No single flat rate applies to all imports. Four factors determine the exact customs duty payable:',
        ],
        bullets: [
          'HS Tariff Code: The internationally standardized 6-digit Harmonized System code (extended to 8–12 digits nationally) describing exact product material and function.',
          'Country of Origin: Where the product was substantially manufactured—not merely where it shipped from. Free Trade Agreements can lower or eliminate duty with a valid Certificate of Origin.',
          'Customs Valuation Basis: Many countries assess duty on CIF value (Cost + Insurance + Freight), whereas others assess on FOB goods value.',
          'De Minimis Thresholds: Some jurisdictions waive duties on low-value personal parcels below an official statutory threshold.',
        ],
      },
    ],
    relatedToolSlugs: ['customs-duty-calculator', 'import-duty-calculator', 'international-shipping-cost-calculator'],
    relatedArticleSlugs: ['import-duty-vs-customs-duty', 'how-to-calculate-import-costs', 'shipping-documents-checklist'],
  },
  {
    id: 17,
    slug: 'import-duty-vs-customs-duty',
    title: 'Import Duty vs Customs Duty',
    category: 'Customs & Compliance',
    readMinutes: 5,
    summary:
      'Clarify the terminology difference between customs duty, import duty, import VAT/GST, and brokerage fees on cross-border commercial invoices.',
    seoTitle: 'Import Duty vs Customs Duty – Clear Terminology Guide | RajShippingBox',
    seoDescription:
      'Learn the exact difference between customs duty, import duty, import VAT/GST, and customs clearance fees when importing goods.',
    sections: [
      {
        h2: 'Are Import Duty and Customs Duty the Same Thing?',
        paragraphs: [
          'In everyday shipping conversations, people often use "import duty" and "customs duty" interchangeably—and for inbound goods they usually refer to the same tariff charge. Technically, however, Customs Duty is the broader umbrella term covering tariffs on both imports and exports, whereas Import Duty specifically refers to the tariff charged on goods entering a country.',
        ],
      },
      {
        h2: 'How Import Taxes (VAT / GST) Differ from Duty',
        paragraphs: [
          'Alongside import duty, most countries levy an indirect consumption tax at the border—such as Import VAT in Europe/UK or IGST in India. Critically, import VAT/GST is commonly calculated on top of the sum of CIF value plus Import Duty, meaning higher duty rates also increase the tax base.',
        ],
      },
    ],
    relatedToolSlugs: ['import-duty-calculator', 'customs-duty-calculator'],
    relatedArticleSlugs: ['what-are-customs-duties', 'how-to-calculate-import-costs', 'international-shipping-process-explained'],
  },
  {
    id: 18,
    slug: 'how-to-calculate-import-costs',
    title: 'How to Calculate Import Costs',
    category: 'Customs & Compliance',
    readMinutes: 7,
    summary:
      'Calculate complete landed import cost—from supplier invoice, international freight, and cargo insurance to customs duty, import VAT/GST, and local delivery.',
    seoTitle: 'How to Calculate Import Costs & Total Landed Cost | RajShippingBox',
    seoDescription:
      'Step-by-step formula to calculate total import landed cost including FOB value, freight, insurance, customs duty, VAT/GST, and brokerage.',
    sections: [
      {
        h2: 'Why Total Landed Cost Matters for Importers',
        paragraphs: [
          'A supplier quote of $12 per unit can easily turn into $19 per unit by the time ocean freight, marine insurance, port handling, customs duty, import tax, and domestic trucking are added. Calculating Total Landed Cost before issuing a purchase order protects your retail margin.',
        ],
      },
      {
        h2: 'Landed Cost Calculation Sequence',
        paragraphs: [
          'Build your landed cost sheet in this exact order:',
        ],
        bullets: [
          '1. Compute CIF Value = Commercial Invoice Value + International Freight + Cargo Insurance.',
          '2. Compute Customs Duty = Valuation Basis × Applicable HS Duty Percentage.',
          '3. Compute Import VAT / GST = (CIF Value + Customs Duty) × Local Import Tax Rate (confirm local rule).',
          '4. Add Fixed Destination Charges = Customs brokerage, terminal handling (THC), port storage (if any), and local drayage.',
          '5. Divide Grand Total by Total Sellable Units to obtain your true Landed Cost per Unit.',
        ],
      },
    ],
    exampleNote:
      'Example: $4,000 goods + $500 freight + $50 insurance = $4,550 CIF. At 10% duty ($455) and 18% GST on $5,005 ($900.90) plus $120 brokerage, Total Landed Cost = $6,025.90.',
    relatedToolSlugs: ['import-duty-calculator', 'customs-duty-calculator', 'freight-cost-calculator'],
    relatedArticleSlugs: ['what-are-customs-duties', 'import-duty-vs-customs-duty', 'shipping-cost-factors-for-businesses'],
  },
  {
    id: 19,
    slug: 'shipping-documents-checklist',
    title: 'Shipping Documents Checklist',
    category: 'Customs & Compliance',
    readMinutes: 6,
    summary:
      'Use this essential export and import shipping documents checklist—covering Commercial Invoice, Packing List, Bill of Lading, Air Waybill, and Certificate of Origin.',
    seoTitle: 'International Shipping Documents Checklist | RajShippingBox',
    seoDescription:
      'Complete shipping documents checklist for exporters and importers including Commercial Invoice, Packing List, B/L, AWB, and Certificate of Origin.',
    sections: [
      {
        h2: 'Why Accurate Documentation Prevents Customs Holds',
        paragraphs: [
          'Incomplete or mismatched paperwork is one of the leading causes of avoidable port demurrage and customs inspection delays. Ensure quantities, gross weights, HS codes, and consignee names match identically across every document.',
        ],
      },
      {
        h2: 'Essential Commercial Shipping Documents',
        paragraphs: [
          'Verify which of these core documents your shipment requires:',
        ],
        bullets: [
          'Commercial Invoice: Official transaction record showing seller, buyer, item descriptions, HS codes, unit values, currency, and Incoterms.',
          'Packing List: Detailed carton-by-carton count, net weight, gross weight, dimensions, and shipping marks.',
          'Bill of Lading (B/L) or Air Waybill (AWB): Primary transport contract and receipt of cargo issued by the carrier.',
          'Certificate of Origin (COO): Verifies manufacturing origin—often needed to claim preferential tariff reductions.',
          'Cargo Insurance Certificate: Proof of transit coverage when shipping under CIF or CIP terms.',
          'Special Compliance Certificates: Phytosanitary, MSDS/SDS (for chemicals/batteries), fumigation, or product safety certificates where regulated.',
        ],
      },
    ],
    relatedToolSlugs: ['shipping-label-generator', 'cargo-weight-converter', 'cbm-calculator'],
    relatedArticleSlugs: ['what-is-a-bill-of-lading', 'what-is-an-air-waybill', 'international-shipping-process-explained'],
  },
  {
    id: 20,
    slug: 'what-is-a-bill-of-lading',
    title: 'What Is a Bill of Lading?',
    category: 'Customs & Compliance',
    readMinutes: 6,
    summary:
      'Understand the three legal roles of a Bill of Lading (B/L) in ocean and road freight, plus the differences between Original B/L, Telex Release, and Sea Waybill.',
    seoTitle: 'What Is a Bill of Lading (B/L)? Types & Functions | RajShippingBox',
    seoDescription:
      'Learn what a Bill of Lading is in freight shipping, its three legal functions, and when to use an Original B/L, Telex Release, or Sea Waybill.',
    sections: [
      {
        h2: 'The Three Functions of a Bill of Lading',
        paragraphs: [
          'A Bill of Lading (B/L or BoL) is the single most important transport document in ocean and road freight. Legally, an ocean negotiable Bill of Lading serves three roles simultaneously:',
        ],
        bullets: [
          'Receipt of Goods: Confirms the carrier received the listed cargo in apparent good order.',
          'Contract of Carriage: Sets out the terms and conditions under which the carrier transports the shipment.',
          'Document of Title: Gives the lawful holder legal ownership and the right to claim cargo release at destination.',
        ],
      },
      {
        h2: 'Common Bill of Lading Types',
        paragraphs: [
          'Depending on payment trust between buyer and seller, shippers choose between an Original (Negotiable) B/L, a Surrendered / Telex Release B/L (where originals are surrendered at origin for electronic release), or a non-negotiable Sea Waybill (ideal for trusted partners or inter-company transfers where fast release is preferred).',
        ],
      },
    ],
    relatedToolSlugs: ['freight-cost-calculator', 'container-loading-calculator', 'tracking-number-organizer'],
    relatedArticleSlugs: ['what-is-an-air-waybill', 'shipping-documents-checklist', 'international-shipping-process-explained'],
  },
];
