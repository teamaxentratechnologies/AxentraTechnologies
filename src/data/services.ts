export type ServiceIconKey =
  | 'code'
  | 'globe'
  | 'layout'
  | 'smartphone'
  | 'shopping-cart'
  | 'package'
  | 'sparkles'
  | 'pen-tool'
  | 'cloud'
  | 'wrench';

export interface ServiceItem {
  id: string;
  slug: string;
  legacySlugs?: string[];
  title: string;
  shortDescription: string;
  description: string;
  icon: ServiceIconKey;
  featured?: boolean;
  benefits: string[];
  technologies: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software-development',
    slug: 'custom-software-development',
    legacySlugs: ['software-development'],
    title: 'Custom Software Development',
    shortDescription:
      'Tailored business software, SaaS platforms, and internal management systems built around your workflows.',
    description:
      'We design and build custom software applications that replace rigid spreadsheets and disconnected tools—engineered around your exact business rules, approvals, and reporting needs.',
    icon: 'code',
    featured: true,
    benefits: [
      'Built around your real operational workflows rather than rigid off-the-shelf templates',
      'Modular, maintainable architecture designed to grow smoothly with your team',
      'Role-based access control, clean data validation, and reliable API integrations',
    ],
    technologies: ['TypeScript', 'Node.js', 'Java', 'Python', 'PostgreSQL', 'MongoDB'],
    deliverables: [
      'Custom business management systems & internal operations tools',
      'Multi-tenant SaaS platforms & subscription-ready portals',
      'Role-based admin consoles, audit trails, and reporting views',
      'Structured technical documentation & source code handover',
    ],
  },
  {
    id: 'website-development',
    slug: 'website-development',
    legacySlugs: ['web-development'],
    title: 'Website Development',
    shortDescription:
      'Fast, responsive corporate websites and landing pages crafted for trust, clarity, and search visibility.',
    description:
      'We build modern business websites that load fast on Indian mobile networks, communicate your value clearly, and convert visitors into genuine project or sales inquiries.',
    icon: 'globe',
    benefits: [
      'Mobile-first responsive layouts verified across phones, tablets, and desktops',
      'Clean semantic HTML, structured metadata, and search-friendly architecture',
      'Accessible typography, clear inquiry flows, and easy future content updates',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Next.js'],
    deliverables: [
      'Corporate, startup, and service-business marketing websites',
      'Product launch pages & conversion-focused inquiry funnels',
      'SEO foundations including Open Graph, sitemap, and structured data',
      'Fast static or edge-cached production deployment',
    ],
  },
  {
    id: 'web-application-development',
    slug: 'web-application-development',
    title: 'Web Application Development',
    shortDescription:
      'Interactive dashboards, customer portals, booking systems, and data-heavy browser applications.',
    description:
      'From real-time counter billing tools to client portals and financial planning platforms, we engineer dependable full-stack web applications that work seamlessly on any device.',
    icon: 'layout',
    featured: true,
    benefits: [
      'Single responsive codebase serving desktop staff and on-the-go mobile users',
      'Fast client interfaces paired with structured, validated backend APIs',
      'Filterable ledgers, PDF/CSV exports, and real-time operational summaries',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    deliverables: [
      'Role-specific admin dashboards & employee portals',
      'Customer self-service apps, calculators, and inquiry desks',
      'Interactive analytics, ledger search, and downloadable reports',
      'Secure authentication & server-side input validation',
    ],
  },
  {
    id: 'mobile-application-development',
    slug: 'mobile-application-development',
    legacySlugs: ['mobile-app-development'],
    title: 'Mobile Application Development',
    shortDescription:
      'Android, iOS, and cross-platform mobile apps engineered for smooth performance and everyday usability.',
    description:
      'We build intuitive mobile applications for customers and field teams—designed for responsive touch interactions, dependable API sync, and readiness for Google Play and App Store.',
    icon: 'smartphone',
    benefits: [
      'Consistent Android and iOS experience from clean cross-platform or native builds',
      'Touch-friendly navigation, push notifications, and resilient error handling',
      'Structured release preparation and post-launch version updates',
    ],
    technologies: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'REST APIs'],
    deliverables: [
      'Cross-platform Android & iOS mobile applications',
      'Native mobile modules where device hardware access is required',
      'Backend API integration, sign-in flows, and notifications',
      'Store-ready builds, release checklists, and maintenance support',
    ],
  },
  {
    id: 'ecommerce-development',
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription:
      'Online storefronts with product catalogs, UPI-ready checkout flows, order tracking, and admin control.',
    description:
      'Launch and scale an online store built for Indian shoppers—supporting fast mobile browsing, structured product catalogs, order management, and seamless payment gateway integration.',
    icon: 'shopping-cart',
    benefits: [
      'Frictionless mobile checkout tuned for everyday Indian shopping habits',
      'Centralized product, variant, pricing, and discount management',
      'Automated order summaries, invoicing, and delivery status updates',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Payment Gateways'],
    deliverables: [
      'Responsive storefront with category search, filters, and cart',
      'Payment gateway integration (UPI, cards, net banking) via provider APIs',
      'Admin panel for products, orders, customers, and coupons',
      'Order confirmation emails & downloadable invoice support',
    ],
  },
  {
    id: 'inventory-management-systems',
    slug: 'inventory-management-systems',
    legacySlugs: ['erp-and-crm-solutions'],
    title: 'Inventory Management Systems',
    shortDescription:
      'Multi-branch billing, POS counters, stock control, credit ledgers, and operational ERP/CRM tools.',
    description:
      'Keep every shop, warehouse, and counter synchronized in one system. We build practical inventory, billing, GST-ready record keeping, and credit tracking platforms tailored to retail and distribution teams.',
    icon: 'package',
    benefits: [
      'Real-time visibility across stock levels, daily collections, and branch sales',
      'Shared rate catalogs that update pricing consistently across every counter',
      'Built-in credit ledgers, partial payment tracking, and PDF/CSV reporting',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'SQL Server', 'PDF/CSV Export'],
    deliverables: [
      'Multi-shop POS & counter billing web applications',
      'Centralized product catalog, per-unit rates, and stock alerts',
      'Customer & B2B credit ledgers with pending bill settlement',
      'Custom CRM pipelines, staff roles, and exportable business reports',
    ],
  },
  {
    id: 'business-automation',
    slug: 'business-automation',
    legacySlugs: ['ai-and-automation'],
    title: 'Business Automation',
    shortDescription:
      'Workflow automation, AI-assisted tools, document processing, and smart reporting integrations.',
    description:
      'Cut down repetitive manual tasks across sales, operations, and support. We connect your existing tools and integrate practical AI workflows where they genuinely save time and reduce errors.',
    icon: 'sparkles',
    benefits: [
      'Automate repetitive intake, routing, follow-ups, and report generation',
      'Keep human oversight with clear validation and transparent fallback handling',
      'Connect web forms, email delivery, CRMs, and spreadsheets cleanly',
    ],
    technologies: ['Python', 'Node.js', 'TypeScript', 'Google Gemini API', 'Webhooks', 'REST APIs'],
    deliverables: [
      'Automated lead capture, notification, and follow-up workflows',
      'AI-powered internal assistants & document summarization tools',
      'Scheduled reporting pipelines and cross-system data sync',
      'Practical API integrations connecting existing business apps',
    ],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    legacySlugs: ['ui-ux-and-product-design'],
    title: 'UI/UX Design',
    shortDescription:
      'Clean product interfaces, wireframes, interactive prototypes, and reusable component design systems.',
    description:
      'Clear interfaces drive faster adoption and fewer support tickets. We map user journeys, prototype key screens before coding, and deliver consistent design systems built for accessibility.',
    icon: 'pen-tool',
    benefits: [
      'Test flows with clickable prototypes before investing in full development',
      'Consistent typography, spacing, and components across every screen',
      'High-contrast, accessible layouts designed for real everyday users',
    ],
    technologies: ['Figma', 'Interactive Prototyping', 'Design Systems', 'UX Research', 'WCAG AA'],
    deliverables: [
      'User flow diagrams, wireframes, and information architecture',
      'High-fidelity responsive UI mockups for web and mobile',
      'Reusable component tokens ready for clean frontend handoff',
      'UX audits to simplify existing cluttered business software',
    ],
  },
  {
    id: 'cloud-solutions-and-deployment',
    slug: 'cloud-solutions-and-deployment',
    legacySlugs: ['cloud-and-devops'],
    title: 'Cloud Solutions & Deployment',
    shortDescription:
      'Reliable hosting setup, CI/CD pipelines, containerized builds, domain configuration, and scaling.',
    description:
      'We set up clean, cost-efficient cloud deployments so your applications stay fast, secure, and straightforward to update without paying for unnecessary infrastructure.',
    icon: 'cloud',
    benefits: [
      'Cost-conscious hosting choices matched to your actual traffic stage',
      'Automated build and deployment pipelines that reduce manual release mistakes',
      'Clean separation of staging and production environments with SSL',
    ],
    technologies: ['Vercel', 'AWS', 'Google Cloud', 'Docker', 'GitHub Actions', 'Linux'],
    deliverables: [
      'Production deployment, custom domains, DNS, and SSL setup',
      'Environment variable hygiene and secure server configuration',
      'CI/CD automated build, type-check, and release pipelines',
      'Backup routines, caching, and performance tuning guidance',
    ],
  },
  {
    id: 'maintenance-and-technical-support',
    slug: 'maintenance-and-technical-support',
    legacySlugs: ['it-consulting-and-maintenance'],
    title: 'Maintenance & Technical Support',
    shortDescription:
      'Ongoing bug fixes, dependency upgrades, security reviews, performance tuning, and technical guidance.',
    description:
      'Software needs dependable care after launch. We help teams stabilize existing applications, fix regressions quickly, upgrade outdated packages, and plan future features with clarity.',
    icon: 'wrench',
    benefits: [
      'Fast resolution of production bugs and user-reported issues',
      'Proactive security updates, performance audits, and cleanup',
      'Honest build-vs-buy and architecture advice as your product evolves',
    ],
    technologies: ['Code Audits', 'Performance Profiling', 'TypeScript', 'Database Tuning', 'Security Hardening'],
    deliverables: [
      'Bug fixes, UI polish, and incremental feature enhancements',
      'Legacy codebase modernization and dependency upgrades',
      'Database indexing, query cleanup, and bundle size optimization',
      'Structured handover documentation and ongoing support plans',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find(
    (s) => s.slug === slug || (s.legacySlugs && s.legacySlugs.includes(slug))
  );
}
