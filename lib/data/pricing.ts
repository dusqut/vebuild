import type { ServiceDivisionId } from '../config/enquiry';

export interface PricingPackage {
  id: string;
  name: string;
  divisionSlug: Exclude<ServiceDivisionId, 'multiple-or-unsure'>;
  categoryLabel: string;
  billingModel: 'Project-Based' | 'Monthly Retainer' | 'Custom Scope';
  /**
   * Editable starting price fields.
   * Keep null until approved commercial figures are confirmed by the owner.
   * Example once approved: startingPriceOMR: 'From OMR 350', startingPriceNote: 'One-time project fee'
   */
  startingPriceOMR: string | null;
  startingPriceNote?: string;
  indicativeTimeline: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export const PRICING_CONFIG = {
  currencyLabel: 'OMR / USD proposals available',
  showIndicativeFigures: false,
  thirdPartyDisclaimer:
    'All proposals are scoped transparently based on your exact requirements. Third-party costs—including domain registration, cloud hosting, email services, paid SaaS or CRM subscriptions, payment gateway merchant fees, paid APIs, stock media, photography production, and ad spend—are billed separately or paid directly to the respective providers.',
};

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'business-website-starter',
    name: 'Business Website Starter',
    divisionSlug: 'digital-commerce',
    categoryLabel: 'Digital Commerce',
    billingModel: 'Project-Based',
    startingPriceOMR: null,
    indicativeTimeline: '2 – 4 weeks',
    idealFor: 'SMEs, service providers, and local businesses establishing a credible online presence.',
    summary:
      'A clean, mobile-first business website structured to explain your offerings clearly, build trust, and convert visitors into enquiries.',
    deliverables: [
      'Custom responsive design aligned with your brand identity',
      'Core business pages (Home, About, Services, Contact, Quote Form)',
      'WhatsApp click-to-chat integration with prefilled enquiry text',
      'On-page technical SEO setup, sitemap & Google indexing readiness',
      'Lead enquiry capture with email notification',
      'Translation-ready architecture prepared for future Arabic support',
    ],
    highlighted: true,
    ctaLabel: 'Request Website Quote',
  },
  {
    id: 'online-store',
    name: 'Online Store',
    divisionSlug: 'digital-commerce',
    categoryLabel: 'Digital Commerce',
    billingModel: 'Project-Based',
    startingPriceOMR: null,
    indicativeTimeline: '4 – 8 weeks',
    idealFor: 'Retailers, specialty brands, and merchants ready to sell online across Oman and the GCC.',
    summary:
      'A complete e-commerce storefront or structured ordering store designed for smooth mobile shopping, local delivery rules, and manageable daily operations.',
    deliverables: [
      'Structured product catalogue with categories, variants & pricing',
      'Mobile-optimised shopping cart and streamlined checkout',
      'Payment gateway integration (subject to merchant approval) & COD options',
      'Delivery zone configuration for Muscat, Oman governorates & beyond',
      'WhatsApp order assistance and automated order notifications',
      'Admin dashboard training so your team can update products and orders',
    ],
    highlighted: true,
    ctaLabel: 'Request Online Store Quote',
  },
  {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    divisionSlug: 'business-automation',
    categoryLabel: 'Business Automation & AI',
    billingModel: 'Project-Based',
    startingPriceOMR: null,
    indicativeTimeline: '1 – 4 weeks',
    idealFor: 'Growing SMEs losing enquiries or staff hours to repetitive manual admin and disconnected tools.',
    summary:
      'Targeted automation connecting your enquiry forms, CRM, spreadsheets, notifications, and customer follow-ups into one reliable workflow.',
    deliverables: [
      'Workflow audit mapping your current operational bottlenecks',
      'Automated enquiry capture, routing, and instant notifications',
      'CRM pipeline or structured lead-tracking setup',
      'Automated customer acknowledgement and follow-up sequences',
      'Integration between core business apps and reporting sheets',
      'Documentation and handover walkthrough for your team',
    ],
    ctaLabel: 'Discuss Automation Scope',
  },
  {
    id: 'digital-marketing-content',
    name: 'Digital Marketing & Content',
    divisionSlug: 'digital-marketing',
    categoryLabel: 'Digital Marketing & Content',
    billingModel: 'Monthly Retainer',
    startingPriceOMR: null,
    indicativeTimeline: 'Monthly or Campaign-Based',
    idealFor: 'Businesses looking to improve local search visibility, Google Maps presence, and brand consistency.',
    summary:
      'Practical local SEO, Google Business Profile optimisation, structured content planning, and clean promotional assets focused on enquiries.',
    deliverables: [
      'Google Business Profile audit, setup, and ongoing optimisation',
      'Technical and on-page SEO improvements for priority service pages',
      'Structured monthly social content plan and business copywriting',
      'Digital catalogue and promotional asset formatting',
      'Conversion tracking setup for forms, calls, and WhatsApp clicks',
      'Clear monthly summary focused on visibility and enquiry activity',
    ],
    ctaLabel: 'Discuss Marketing Support',
  },
  {
    id: 'website-maintenance-support',
    name: 'Website Maintenance & Support',
    divisionSlug: 'technology-it',
    categoryLabel: 'Technology & IT',
    billingModel: 'Monthly Retainer',
    startingPriceOMR: null,
    indicativeTimeline: 'Ongoing Monthly Plan',
    idealFor: 'Businesses with an existing website or web application that need dependable upkeep and technical care.',
    summary:
      'Structured ongoing care covering security updates, uptime checks, backups, performance hygiene, and agreed monthly content or technical updates.',
    deliverables: [
      'Routine framework, package, and security patch updates',
      'Scheduled backups and deployment health monitoring',
      'Website speed, broken-link, and form-delivery checks',
      'Agreed monthly allocation for content updates and minor improvements',
      'Technical troubleshooting during standard business hours',
      'Clear monthly maintenance summary without hidden retainers',
    ],
    ctaLabel: 'Enquire About Support Plans',
  },
  {
    id: 'custom-technology-solutions',
    name: 'Custom Technology Solutions',
    divisionSlug: 'technology-it',
    categoryLabel: 'Technology & IT',
    billingModel: 'Custom Scope',
    startingPriceOMR: null,
    indicativeTimeline: 'Scoped by milestone',
    idealFor: 'Startups, distributors, and organisations needing bespoke web applications, portals, or mobile apps.',
    summary:
      'End-to-end architecture and full-stack development in Next.js, React, Laravel, or mobile frameworks scoped into clear delivery milestones.',
    deliverables: [
      'Technical discovery, architecture blueprint, and milestone plan',
      'Custom web application, B2B portal, or mobile app engineering',
      'Role-based authentication, database design, and secure APIs',
      'Third-party ERP, payment, or messaging API integrations',
      'Production cloud deployment, testing, and clean documentation',
      'Optional post-launch SLA and iterative feature roadmap',
    ],
    ctaLabel: 'Scope a Custom Project',
  },
];
