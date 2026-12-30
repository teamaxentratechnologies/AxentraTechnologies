export type ProductIconKey =
  | 'inventory'
  | 'pos'
  | 'wholesale'
  | 'restaurant'
  | 'pharmacy'
  | 'supermarket'
  | 'jewellery'
  | 'crm'
  | 'accounting'
  | 'ecommerce';

export type ProductCategory =
  | 'Retail & Billing'
  | 'Distribution & Trade'
  | 'Hospitality & Health'
  | 'Business Operations'
  | 'Digital Commerce';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  icon: ProductIconKey;
  accentGradient: string;
  iconColorClass: string;
  shortDescription: string;
  overview: string;
  features: string[];
  benefitSummary: string;
  benefits: string[];
  problemsSolved: string[];
  suitableFor: string[];
  relatedServiceSlug: string;
}

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Retail & Billing',
  'Distribution & Trade',
  'Hospitality & Health',
  'Business Operations',
  'Digital Commerce',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'inventory-management-system',
    slug: 'inventory-management-system',
    name: 'Inventory Management System',
    category: 'Distribution & Trade',
    icon: 'inventory',
    accentGradient: 'from-blue-500/12 via-sky-500/8 to-transparent',
    iconColorClass: 'text-[#0071e3] bg-blue-50 border-blue-200/70',
    shortDescription:
      'Keep stock accurate across warehouses, godowns, and branches with real-time tracking, purchase entries, and low-stock alerts.',
    overview:
      'Our Inventory Management System is designed to replace disconnected registers and spreadsheets with a unified stock ledger. Track inward purchases, outward sales, inter-branch transfers, and reorder thresholds from one clean web workspace tailored to your product units.',
    features: [
      'Real-time stock tracking by product, SKU, and unit',
      'Purchase entry & supplier inward stock management',
      'Sales deduction & outward stock movement tracking',
      'Automated low-stock & reorder level alerts',
      'Filterable inventory valuation & movement reports',
      'Multi-location godown & branch stock management',
    ],
    benefitSummary:
      'Avoid stockouts, cut over-ordering waste, and get clear branch-wise stock visibility every day.',
    benefits: [
      'Know exact available quantities across every shop or warehouse before committing orders',
      'Reduce manual reconciliation errors between purchase bills and physical shelves',
      'Identify fast-moving and slow-moving items early to protect working capital',
      'Export structured stock summaries quickly for audits and team reviews',
    ],
    problemsSolved: [
      'Manual registers falling out of sync during busy counter hours',
      'Unexpected stockouts on high-demand items or excess dead stock tying up cash',
      'Difficulty tracking stock transfers and balances across multiple branches',
      'Slow end-of-day reporting when checking what came in and what sold',
    ],
    suitableFor: [
      'Multi-branch retail businesses',
      'Godown & warehouse operators',
      'Trading & hardware shops',
      'Manufacturing & packaging units',
      'Regional distributors',
    ],
    relatedServiceSlug: 'inventory-management-systems',
  },
  {
    id: 'retail-pos-and-billing-software',
    slug: 'retail-pos-and-billing-software',
    name: 'Retail POS & Billing Software',
    category: 'Retail & Billing',
    icon: 'pos',
    accentGradient: 'from-indigo-500/12 via-blue-500/8 to-transparent',
    iconColorClass: 'text-indigo-600 bg-indigo-50 border-indigo-200/70',
    shortDescription:
      'Speed up counter checkout with quick billing, barcode-ready architecture, clean invoices, and organized customer records.',
    overview:
      'Built for busy retail counters where speed and accuracy matter. Create clean invoices in seconds, maintain your product catalog with pricing rules, record payment modes, and review daily sales totals without waiting until closing time.',
    features: [
      'Fast counter billing designed for minimal clicks',
      'Centralized product catalog & pricing management',
      'Barcode-ready item lookup architecture',
      'Digital & printable invoice generation',
      'Daily, weekly & item-wise sales reports',
      'Customer purchase history & contact records',
    ],
    benefitSummary:
      'Serve more shoppers quickly, cut billing mistakes, and keep daily cash and digital collections organized.',
    benefits: [
      'Shorten checkout queues with an intuitive keyboard and touch-friendly billing screen',
      'Maintain consistent item rates and discounts across every counter',
      'Keep clear payment splits and invoice history ready for customer queries',
      'Monitor daily counter performance from a single dashboard view',
    ],
    problemsSolved: [
      'Slow handwritten bills causing queues during peak evening and weekend traffic',
      'Pricing mismatches between shelf tags and counter calculations',
      'Lost invoice copies when customers return for exchanges or warranties',
      'Time-consuming daily cash tallying across cash, card, and UPI payments',
    ],
    suitableFor: [
      'Apparel & garment stores',
      'Electronics & mobile shops',
      'Footwear & accessory outlets',
      'Stationery & general retail stores',
      'Home decor & gift shops',
    ],
    relatedServiceSlug: 'inventory-management-systems',
  },
  {
    id: 'wholesale-management-system',
    slug: 'wholesale-management-system',
    name: 'Wholesale Management System',
    category: 'Distribution & Trade',
    icon: 'wholesale',
    accentGradient: 'from-slate-500/12 via-sky-500/8 to-transparent',
    iconColorClass: 'text-slate-700 bg-slate-100 border-slate-200/80',
    shortDescription:
      'Manage bulk orders, dealer-specific rate slabs, credit ledgers, supplier purchases, and warehouse stock seamlessly.',
    overview:
      'Wholesale operations run on volume pricing, repeat dealer accounts, and disciplined credit follow-ups. Our Wholesale Management System brings bulk order booking, party-wise pricing, pending payment tracking, and inward stock records into one dependable platform.',
    features: [
      'Bulk order entry & multi-item dispatch tracking',
      'Tiered wholesale pricing & dealer rate slabs',
      'Dealer & party account management directory',
      'Credit ledger, due dates & pending payment tracking',
      'Supplier purchase records & inward entries',
      'Real-time warehouse stock & batch allocation',
    ],
    benefitSummary:
      'Stay on top of dealer balances, fulfill large orders faster, and protect margins with accurate bulk pricing.',
    benefits: [
      'Track pending receivables and partial settlements per dealer without guesswork',
      'Apply consistent party-wise rates automatically on repeat wholesale orders',
      'Reduce dispatch errors by linking order quantities directly to live stock',
      'Generate crisp account statements for quick reconciliation with buyers',
    ],
    problemsSolved: [
      'Forgotten credit balances and delayed follow-ups on overdue party bills',
      'Manual calculation errors across bulk quantities, units, and wholesale slabs',
      'Misplaced paper orders between sales reps and warehouse packing staff',
      'Difficulty comparing supplier purchase costs against selling rates',
    ],
    suitableFor: [
      'FMCG & grocery wholesalers',
      'Electrical & plumbing distributors',
      'Textile & garment wholesalers',
      'Agri-supply & grain traders',
      'B2B supply agencies',
    ],
    relatedServiceSlug: 'inventory-management-systems',
  },
  {
    id: 'restaurant-management-system',
    slug: 'restaurant-management-system',
    name: 'Restaurant Management System',
    category: 'Hospitality & Health',
    icon: 'restaurant',
    accentGradient: 'from-amber-500/12 via-orange-500/8 to-transparent',
    iconColorClass: 'text-amber-700 bg-amber-50 border-amber-200/70',
    shortDescription:
      'Streamline dining service with table tracking, digital menu control, kitchen order flow, quick billing, and sales reports.',
    overview:
      'Keep your front-of-house staff and kitchen aligned during the busiest lunch and dinner rushes. Manage table statuses, edit menus and pricing instantly, track kitchen order tickets clearly, and close bills accurately across dine-in and takeaway orders.',
    features: [
      'Live table occupancy & floor status management',
      'Dine-in, takeaway & counter order management',
      'Easy menu categories, items & pricing updates',
      'Kitchen order ticket (KOT) status tracking',
      'Fast bill generation, splits & discount handling',
      'Daily item popularity & revenue sales reports',
    ],
    benefitSummary:
      'Speed up table turnover, cut missed kitchen orders, and see which dishes drive your daily revenue.',
    benefits: [
      'Eliminate confusion between waiters and the kitchen with clear order statuses',
      'Update seasonal specials, availability, and prices in moments',
      'Reduce billing delays so guests enjoy a smoother checkout experience',
      'Review peak hours and top-selling menu items to plan prep smarter',
    ],
    problemsSolved: [
      'Misread handwritten kitchen slips leading to wrong or delayed dishes',
      'Bottlenecks while generating split bills during busy service windows',
      'Outdated printed menu rates causing disputes at checkout',
      'Limited visibility into which menu categories perform best each week',
    ],
    suitableFor: [
      'Family restaurants & diners',
      'Cafes, bakeries & coffee shops',
      'Quick-service food outlets (QSR)',
      'Cloud kitchens',
      'Food courts & canteens',
    ],
    relatedServiceSlug: 'web-application-development',
  },
  {
    id: 'pharmacy-management-system',
    slug: 'pharmacy-management-system',
    name: 'Pharmacy Management System',
    category: 'Hospitality & Health',
    icon: 'pharmacy',
    accentGradient: 'from-teal-500/12 via-emerald-500/8 to-transparent',
    iconColorClass: 'text-teal-700 bg-teal-50 border-teal-200/70',
    shortDescription:
      'Stay compliant and organized with medicine inventory, batch tracking, expiry alerts, supplier purchases, and fast billing.',
    overview:
      'Pharmacies manage thousands of SKUs where batch accuracy and expiry visibility are essential. Our Pharmacy Management System tracks stock by batch and expiry date, alerts your team ahead of expiring inventory, simplifies supplier entries, and keeps counter billing crisp.',
    features: [
      'Medicine catalog & unit-level inventory tracking',
      'Batch number tracking across inward & sales entries',
      'Proactive near-expiry & expired stock alerts',
      'Distributor purchase entry & bill history',
      'Fast prescription counter billing & invoicing',
      'Comprehensive stock valuation & sales reports',
    ],
    benefitSummary:
      'Minimize expiry losses, speed up medicine lookup, and keep batch-wise stock records ready anytime.',
    benefits: [
      'Spot near-expiry batches early enough to plan timely supplier returns',
      'Locate substitute strengths or brands quickly during counter billing',
      'Maintain clean supplier purchase history for smooth reordering',
      'Review daily sales and margin summaries without manual sheet tallying',
    ],
    problemsSolved: [
      'Losses from discovering expired medicines only during manual shelf checks',
      'Slow billing while searching across thousands of similar medicine names',
      'Inaccurate batch counts across strip, pack, and box units',
      'Missing purchase records when verifying supplier rates or returns',
    ],
    suitableFor: [
      'Independent retail medical stores',
      'Multi-outlet pharmacy chains',
      'Hospital & clinic dispensaries',
      'Surgical & healthcare supply shops',
      'Ayurvedic & wellness stores',
    ],
    relatedServiceSlug: 'inventory-management-systems',
  },
  {
    id: 'supermarket-management-system',
    slug: 'supermarket-management-system',
    name: 'Supermarket Management System',
    category: 'Retail & Billing',
    icon: 'supermarket',
    accentGradient: 'from-emerald-500/12 via-teal-500/8 to-transparent',
    iconColorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200/70',
    shortDescription:
      'Handle high-volume grocery retail with organized categories, rapid POS billing, stock control, promotional offers, and analytics.',
    overview:
      'Supermarkets juggle rapid footfall, broad product assortments, and frequent promotional schemes. Our Supermarket Management System combines fast multi-item checkout, clean department categories, real-time stock tracking, flexible offer rules, and actionable sales analytics.',
    features: [
      'Large-catalog product & variant management',
      'Rapid multi-item POS counter billing',
      'Department, aisle & category organization',
      'Live stock tracking & low-stock replenishment alerts',
      'Flexible discounts, combos & seasonal offer setup',
      'Category-wise revenue & peak-hour sales analytics',
    ],
    benefitSummary:
      'Keep shelves stocked, run timely promotions smoothly, and accelerate high-volume grocery checkouts.',
    benefits: [
      'Move long shopping baskets through billing lanes faster with clean workflows',
      'Launch weekend or festival offers without manual price overrides at counters',
      'Spot fast-moving essentials before empty shelves cost you repeat customers',
      'Understand category contribution and basket trends across stores',
    ],
    problemsSolved: [
      'Long billing queues caused by slow item lookup and manual discount math',
      'Frequent stockouts on daily essentials while slower items pile up',
      'Errors from running multiple combo offers across different cashiers',
      'Lack of consolidated sales visibility across grocery departments',
    ],
    suitableFor: [
      'Supermarkets & hypermarkets',
      'Neighborhood kirana & marts',
      'Organic & specialty grocery stores',
      'Departmental stores',
      'Mini-mart chains',
    ],
    relatedServiceSlug: 'inventory-management-systems',
  },
  {
    id: 'jewellery-shop-management-system',
    slug: 'jewellery-shop-management-system',
    name: 'Jewellery Shop Management System',
    category: 'Retail & Billing',
    icon: 'jewellery',
    accentGradient: 'from-yellow-500/12 via-amber-500/8 to-transparent',
    iconColorClass: 'text-amber-700 bg-amber-50/90 border-amber-200/80',
    shortDescription:
      'Track high-value ornaments with structured jewellery records, purchase and sales ledgers, customer profiles, and reporting.',
    overview:
      'High-value retail demands precision, transparent billing, and trusted customer record-keeping. Our Jewellery Shop Management System organizes piece-level inventory, purchase and sales entries, detailed invoices, customer histories, and clear business summaries in one secure workflow.',
    features: [
      'Structured jewellery inventory & piece records',
      'Weight, category & product detail cataloging',
      'Purchase & sales entry ledger management',
      'Customer profiles, history & contact records',
      'Clean itemized billing & invoice generation',
      'Sales, stock & valuation reporting views',
    ],
    benefitSummary:
      'Maintain accurate ornament records, build buyer trust with transparent bills, and simplify daily reconciliation.',
    benefits: [
      'Account for every item accurately across categories and stock movements',
      'Present clear, well-structured itemized invoices at the showroom desk',
      'Recall returning customer preferences and past purchases instantly',
      'Review daily showroom activity and inventory summaries with confidence',
    ],
    problemsSolved: [
      'Spreadsheet errors across ornament weights, descriptions, and item codes',
      'Time-consuming end-of-day stock verification across display trays',
      'Fragmented customer records slowing down repeat purchases and inquiries',
      'Difficulty compiling accurate purchase vs. sales summaries',
    ],
    suitableFor: [
      'Gold & silver jewellery showrooms',
      'Diamond & bridal boutiques',
      'Custom jewellery workshops',
      'Imitation & fashion jewellery stores',
      'Multi-counter ornament retailers',
    ],
    relatedServiceSlug: 'custom-software-development',
  },
  {
    id: 'crm-and-customer-management',
    slug: 'crm-and-customer-management',
    name: 'CRM & Customer Management',
    category: 'Business Operations',
    icon: 'crm',
    accentGradient: 'from-violet-500/12 via-indigo-500/8 to-transparent',
    iconColorClass: 'text-violet-700 bg-violet-50 border-violet-200/70',
    shortDescription:
      'Centralize every lead and client conversation with structured pipelines, follow-up reminders, activity logs, and reports.',
    overview:
      'Stop losing warm enquiries across personal phones and scattered spreadsheets. Our CRM & Customer Management solution gives your sales and support teams a shared workspace to capture leads, track deal stages, schedule timely follow-ups, and measure pipeline health.',
    features: [
      'Centralized customer & contact database',
      'Lead capture, source tagging & status tracking',
      'Scheduled follow-up & callback reminders',
      'Visual stage-by-stage sales pipeline board',
      'Timestamped call, note & communication records',
      'Lead conversion & team activity reports',
    ],
    benefitSummary:
      'Never miss a promising follow-up, keep your sales team aligned, and convert more enquiries into clients.',
    benefits: [
      'Give every team member instant context before calling or messaging a customer',
      'Keep enquiry ownership clear so leads never fall through the cracks',
      'Track where deals stall in the pipeline and focus effort where it counts',
      'Retain complete client history even when team responsibilities shift',
    ],
    problemsSolved: [
      'Missed callbacks and forgotten leads buried in chat apps or notebooks',
      'Managers lacking clear visibility into pending quotes and deal progress',
      'Duplicate outreach caused by uncoordinated sales spreadsheets',
      'Lost client history when staff members move to other roles',
    ],
    suitableFor: [
      'B2B service companies & agencies',
      'Real estate & property advisors',
      'Coaching & educational institutes',
      'Automotive & showroom sales teams',
      'Distribution & field sales teams',
    ],
    relatedServiceSlug: 'custom-software-development',
  },
  {
    id: 'business-accounting-software',
    slug: 'business-accounting-software',
    name: 'Business Accounting Software',
    category: 'Business Operations',
    icon: 'accounting',
    accentGradient: 'from-cyan-500/12 via-blue-500/8 to-transparent',
    iconColorClass: 'text-cyan-700 bg-cyan-50 border-cyan-200/70',
    shortDescription:
      'Track income, expenses, invoices, and payment histories cleanly with clear financial summaries and exportable reports.',
    overview:
      'Gain day-to-day clarity over your business cash flow without wrestling with overly complicated interfaces. Record income and operating expenses, generate clean invoices, track paid and pending receipts, and share organized financial summaries with your accountant.',
    features: [
      'Categorized income & daily expense tracking',
      'Professional invoice creation & status tracking',
      'Payment receipts & pending dues records',
      'Cash-flow & profit/loss financial summaries',
      'Party-wise receivable & payable visibility',
      'Exportable business & audit-ready reports',
    ],
    benefitSummary:
      'See where money comes in and goes out, collect dues faster, and stay organized for month-end reviews.',
    benefits: [
      'Know real net cash flow anytime instead of waiting for quarter-end tallying',
      'Track overdue customer invoices and upcoming vendor payments in one place',
      'Keep categorized expense records neat and easy to hand over to your CA',
      'Reduce manual entry mistakes with clean, structured voucher workflows',
    ],
    problemsSolved: [
      'Scattered receipts and paper bills delaying monthly expense reconciliation',
      'Unclear visibility into pending payments owed by clients or due to vendors',
      'Last-minute stress preparing summaries for tax filings or reviews',
      'Overly complex accounting screens that slow down non-accountant owners',
    ],
    suitableFor: [
      'Small & medium businesses (SMBs)',
      'Traders, contractors & vendors',
      'Professional service firms',
      'Clinics, studios & consultants',
      'Growing startups & agencies',
    ],
    relatedServiceSlug: 'custom-software-development',
  },
  {
    id: 'ecommerce-management-system',
    slug: 'ecommerce-management-system',
    name: 'E-commerce Management System',
    category: 'Digital Commerce',
    icon: 'ecommerce',
    accentGradient: 'from-sky-500/12 via-blue-500/8 to-transparent',
    iconColorClass: 'text-[#0066cc] bg-sky-50 border-sky-200/70',
    shortDescription:
      'Run your online store end-to-end with catalog control, order fulfillment, customer records, synced stock, and sales analytics.',
    overview:
      'Selling online requires tight coordination between your storefront, inventory, orders, and payments. Our E-commerce Management System provides a unified control panel to manage product listings, process orders, synchronize stock levels, integrate payment gateways, and monitor growth.',
    features: [
      'Structured product catalog, variants & pricing',
      'End-to-end order processing & status tracking',
      'Customer account & order history management',
      'Real-time inventory synchronization across SKUs',
      'Payment gateway integration support (UPI, cards)',
      'Revenue, top-product & order trend analytics',
    ],
    benefitSummary:
      'Process online orders smoothly, prevent overselling out-of-stock items, and track store performance clearly.',
    benefits: [
      'Update products, prices, banners, and stock availability from one dashboard',
      'Keep fulfillment workflows orderly from order placed through delivery',
      'Connect standard Indian payment gateways securely via provider APIs',
      'Spot repeat shoppers and best-selling categories to plan restocking',
    ],
    problemsSolved: [
      'Overselling items online when physical and web stock are updated separately',
      'Missed or delayed order updates frustrating online shoppers',
      'Manual spreadsheet tracking for product variants, prices, and discounts',
      'Limited clarity into which products and channels drive actual revenue',
    ],
    suitableFor: [
      'D2C brands & online retailers',
      'Retail shops launching online delivery',
      'Specialty food & organic brands',
      'Apparel, lifestyle & beauty stores',
      'B2B online ordering portals',
    ],
    relatedServiceSlug: 'ecommerce-development',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
