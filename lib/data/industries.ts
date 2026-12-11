import type { ServiceDivisionId } from '../config/enquiry';

export type IndustryIconKey =
  | 'retail'
  | 'hospitality'
  | 'professional'
  | 'distribution'
  | 'startups';

export interface IndustryProfile {
  slug: string;
  icon: IndustryIconKey;
  title: string;
  shortSummary: string;
  headline: string;
  intro: string;
  challenges: string[];
  howWeHelp: Array<{ title: string; description: string }>;
  practicalUseCases: string[];
  recommendedDivisions: Array<Exclude<ServiceDivisionId, 'multiple-or-unsure'>>;
  faqs: Array<{ question: string; answer: string }>;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const INDUSTRIES: IndustryProfile[] = [
  {
    slug: 'retail-ecommerce',
    icon: 'retail',
    title: 'Retail & E-Commerce',
    shortSummary:
      'Online stores, browsable product catalogues, local payment integration, and WhatsApp-assisted sales for shops and specialty brands.',
    headline: 'Sell Beyond Your Physical Storefront With Practical Digital Commerce.',
    intro:
      'Retailers across Oman often build strong customer loyalty in-store or on Instagram, yet struggle with manual DM order handling, scattered product photos, and no central catalogue. We help retail brands launch clean online stores and streamlined ordering systems that turn browsers into buyers.',
    challenges: [
      'Customers repeatedly message asking for prices, sizes, variants, and delivery fees.',
      'Orders taken manually over Instagram DMs and WhatsApp chats are easy to misread or forget.',
      'Slow or poorly structured online stores lose mobile shoppers before checkout.',
      'Seasonal offers and new collections are difficult to showcase without clean digital catalogues.',
    ],
    howWeHelp: [
      {
        title: 'Structured Online Storefronts & Catalogues',
        description:
          'Fast, mobile-first storefronts organised by collection, variant, and availability—with clear delivery options across Muscat and Oman.',
      },
      {
        title: 'WhatsApp & Online Payment Flows',
        description:
          'Support buyers who prefer instant online card payments as well as shoppers who want to confirm an order quickly over WhatsApp.',
      },
      {
        title: 'Order Notification & Customer Follow-Up',
        description:
          'Automate order acknowledgements, internal fulfillment alerts, and repeat-purchase campaigns.',
      },
      {
        title: 'Searchable Local Presence',
        description:
          'Optimise Google Business Profile and product pages so local shoppers discover your store directly through search.',
      },
    ],
    practicalUseCases: [
      'Specialty fragrance, fashion, electronics, and gift boutiques selling nationwide in Oman',
      'Multi-branch retailers offering online browsing with in-store pickup or local courier delivery',
      'Instagram-first merchants upgrading from manual DM orders to a structured checkout',
    ],
    recommendedDivisions: ['digital-commerce', 'digital-marketing', 'business-automation'],
    faqs: [
      {
        question: 'Can customers still place orders via WhatsApp if they prefer not to pay by card?',
        answer:
          'Yes. We regularly design hybrid commerce flows where customers browse a full online catalogue and choose between online payment, cash on delivery, or sending a prefilled cart summary straight to your WhatsApp sales desk.',
      },
      {
        question: 'Can you handle different delivery rates for Muscat vs. other Oman governorates?',
        answer:
          'Yes. Delivery zones, flat rates, free-shipping thresholds, and in-store pickup options can all be configured clearly in your store setup.',
      },
    ],
    seo: {
      title: 'Digital Solutions for Retail & E-Commerce in Oman',
      description:
        'Online stores, digital product catalogues, payment gateways, and WhatsApp ordering systems built for retail and e-commerce businesses in Oman.',
      keywords: [
        'E-commerce Development Oman',
        'Retail Website Oman',
        'Online Store Muscat',
        'Digital Catalogue Oman',
      ],
    },
  },
  {
    slug: 'hospitality',
    icon: 'hospitality',
    title: 'Restaurants & Hospitality',
    shortSummary:
      'Direct booking enquiries, digital menus, ordering flows, and strong Google Maps visibility for hotels, guesthouses, cafes, and restaurants.',
    headline: 'Attract More Direct Guests and Streamline Everyday Hospitality Orders.',
    intro:
      'In hospitality and dining, customers decide quickly—often from their phone while checking Google Maps, photos, menus, or room availability. VeBuild helps restaurants, cafes, hotels, and guesthouses present their brand professionally and capture direct enquiries and orders.',
    challenges: [
      'Relying entirely on third-party delivery apps or booking aggregators erodes margins and customer relationships.',
      'Outdated PDF menus are frustrating to read on mobile phones and hard to update when prices change.',
      'Incomplete Google Business Profiles and weak local SEO lose walk-in diners and visiting travellers.',
      'Direct reservation, catering, or group booking requests get lost across phone calls and social messages.',
    ],
    howWeHelp: [
      {
        title: 'Mobile-Friendly Hospitality Websites',
        description:
          'Fast, visually clean websites highlighting rooms, dining atmosphere, locations, and direct booking or table enquiry actions.',
      },
      {
        title: 'Digital Menus & Direct Ordering Systems',
        description:
          'QR-accessible menus and direct pickup/delivery ordering flows connected cleanly to WhatsApp or kitchen/order notifications.',
      },
      {
        title: 'Google Maps & Local Search Optimisation',
        description:
          'Structured Google Business Profile setup, accurate categories, opening hours, and high-clarity visual assets for diners and travellers.',
      },
      {
        title: 'Enquiry & Event Booking Automation',
        description:
          'Structured forms for catering, private dining, or group stays that notify staff immediately and track follow-ups.',
      },
    ],
    practicalUseCases: [
      'Boutique hotels, resorts, and guesthouses capturing direct stay enquiries',
      'Restaurants, specialty cafes, and cloud kitchens offering QR menus and direct ordering',
      'Catering companies managing event enquiries and menu packages online',
    ],
    recommendedDivisions: ['digital-commerce', 'digital-marketing', 'business-automation'],
    faqs: [
      {
        question: 'Can we update menu items and prices easily when ingredients or offers change?',
        answer:
          'Yes. Digital menus and ordering systems are built so your team can update item availability, daily specials, and pricing without redesigning a PDF every time.',
      },
      {
        question: 'Do you build websites for hotels and guesthouses outside Oman too?',
        answer:
          'Yes. While Oman is our primary market, we serve hospitality businesses across the GCC and internationally—including our live hospitality project for Glen Falls Rest.',
      },
    ],
    seo: {
      title: 'Websites & Digital Ordering for Restaurants & Hospitality in Oman',
      description:
        'Hospitality websites, QR digital menus, direct ordering systems, and local Google Maps SEO for restaurants, cafes, and hotels in Oman.',
      keywords: [
        'Restaurant Website Oman',
        'Digital Menu Ordering Oman',
        'Hotel Website Design Muscat',
        'Hospitality Digital Solutions Oman',
      ],
    },
  },
  {
    slug: 'professional-services',
    icon: 'professional',
    title: 'Professional Services',
    shortSummary:
      'Authoritative websites, structured consultation enquiries, CRM tracking, and local SEO for clinics, consultancies, contractors, and agencies.',
    headline: 'Build Instant Credibility and Capture Qualified Client Enquiries.',
    intro:
      'For consultancies, engineering firms, clinics, training institutes, accounting practices, and service providers, trust is won before the first phone call. We create clear, professional websites paired with enquiry tracking and follow-up workflows so serious prospects choose you.',
    challenges: [
      'Referrals search your company name online and find an outdated website—or none at all.',
      'Generic contact pages fail to collect the project details needed to qualify enquiries efficiently.',
      'Busy partners and managers forget to follow up on proposals and incoming enquiries.',
      'Service offerings are difficult for prospective clients to understand quickly.',
    ],
    howWeHelp: [
      {
        title: 'Credible Corporate & Service Websites',
        description:
          'Well-structured service pages, clear expertise positioning, and conversion-focused enquiry journeys without clutter.',
      },
      {
        title: 'Qualified Enquiry & Proposal Pipelines',
        description:
          'Custom intake forms that capture scope, timeline, and contact preference, logging every lead into a central management view.',
      },
      {
        title: 'Local Search & Authority Content',
        description:
          'SEO-focused service pages and practical client guides that attract decision-makers searching for reliable specialists.',
      },
      {
        title: 'Ongoing Maintenance & Security',
        description:
          'Keep your company website fast, secure, and up to date as your services, credentials, and case studies expand.',
      },
    ],
    practicalUseCases: [
      'Management, engineering, accounting, and legal consultancies in Muscat and Oman',
      'Private clinics, dental practices, and wellness centres capturing appointment requests',
      'Facility management, contracting, and technical maintenance companies',
    ],
    recommendedDivisions: ['digital-commerce', 'business-automation', 'digital-marketing', 'technology-it'],
    faqs: [
      {
        question: 'How do you help us get better-quality enquiries instead of random messages?',
        answer:
          'We design clear service pages that set accurate expectations and pair them with structured quote forms asking for service type, company details, and project context—so your team spends time on serious prospects.',
      },
      {
        question: 'Can you integrate appointment booking or CRM tools we already use?',
        answer:
          'Yes. We can connect your website forms to booking calendars, CRM tools, or our built-in lead management workflow depending on how your practice operates.',
      },
    ],
    seo: {
      title: 'Websites & Automation for Professional Services in Oman',
      description:
        'Credible business websites, structured lead capture, CRM workflows, and SEO for consultancies, clinics, and service firms in Oman.',
      keywords: [
        'Corporate Website Design Oman',
        'Web Design Muscat',
        'Lead Generation Website Oman',
        'Professional Services Automation Oman',
      ],
    },
  },
  {
    slug: 'distribution',
    icon: 'distribution',
    title: 'Distribution & Wholesale',
    shortSummary:
      'B2B product catalogues, RFQ quote workflows, dealer portals, and operational dashboards for trading, wholesale, and supply companies.',
    headline: 'Modernise Trade Catalogues, Quote Requests, and Order Workflows.',
    intro:
      'Trading companies, importers, and distributors often manage hundreds of SKUs across heavy PDFs, WhatsApp messages, and manual spreadsheets. VeBuild builds searchable B2B catalogues, structured RFQ pipelines, and custom operational tools that make ordering easier for your trade buyers and faster for your sales team.',
    challenges: [
      'Sales reps spend hours resending outdated PDF catalogues and manually pricing repeated RFQ messages.',
      'Trade buyers cannot easily browse product specifications, minimum quantities, or stock categories online.',
      'Enquiries and dealer orders are tracked across individual phones rather than a central company system.',
      'Management lacks clear reporting on which product lines generate the most trade demand.',
    ],
    howWeHelp: [
      {
        title: 'Searchable B2B Digital Catalogues',
        description:
          'Organise brands, SKUs, datasheets, and packaging units into a clean online catalogue where buyers build a quote request list in minutes.',
      },
      {
        title: 'Structured RFQ & CRM Routing',
        description:
          'Capture buyer company details, quantities, and delivery location automatically, then track quotes from New through Proposal Sent to Won.',
      },
      {
        title: 'Custom Dealer & Order Portals',
        description:
          'Role-based portals for repeat trade accounts to view pricing tiers, submit replenishment orders, and download invoices or statements.',
      },
      {
        title: 'Operational Dashboards & App Integrations',
        description:
          'Connect web quote intake with spreadsheets, inventory lists, or accounting workflows to cut manual re-entry.',
      },
    ],
    practicalUseCases: [
      'Foodservice, hospitality supply, and FMCG distributors across Oman',
      'Building materials, hardware, and industrial equipment trading companies',
      'Auto parts, packaging, and B2B wholesale suppliers modernising quote intake',
    ],
    recommendedDivisions: ['digital-commerce', 'business-automation', 'technology-it'],
    faqs: [
      {
        question: 'Can we hide public prices and let trade buyers request a quote instead?',
        answer:
          'Yes. B2B catalogues can display full product details and specifications without public pricing, allowing buyers to add items to an RFQ basket and submit a formal quote request.',
      },
      {
        question: 'Can we upload or update hundreds of products efficiently?',
        answer:
          'Yes. We design catalogue structures with clean category management and CSV/spreadsheet import support so maintaining larger product ranges stays practical for your staff.',
      },
    ],
    seo: {
      title: 'B2B Catalogues & Automation for Distributors in Oman',
      description:
        'Digital B2B product catalogues, RFQ workflows, custom trade portals, and operational automation for wholesale and distribution businesses in Oman.',
      keywords: [
        'B2B Website Oman',
        'Wholesale Product Catalogue Oman',
        'Distribution Software Oman',
        'Business Automation Oman',
      ],
    },
  },
  {
    slug: 'startups-smes',
    icon: 'startups',
    title: 'Startups & SMEs',
    shortSummary:
      'Lean digital foundations, custom MVPs, workflow automation, and dependable technical support tailored for growing teams.',
    headline: 'Build a Strong Digital Foundation Without Overbuilding or Overspending.',
    intro:
      'Early-stage ventures and growing SMEs need technology that delivers commercial value quickly without locking them into fragile templates or expensive enterprise complexity. We act as a practical technology partner—helping you launch cleanly, automate early bottlenecks, and scale with confidence.',
    challenges: [
      'Founders spend too much time coordinating separate freelancers for web design, automation, hosting, and support.',
      'Early websites or MVPs are built hastily and need expensive rework as soon as real customers arrive.',
      'Small teams are stretched thin handling customer enquiries, operations, and tech issues at the same time.',
      'Uncertainty around which tools and custom software are genuinely worth investing in at each stage.',
    ],
    howWeHelp: [
      {
        title: 'Focused Launch Websites & Landing Pages',
        description:
          'Validate offers, explain your value proposition clearly, and start generating qualified enquiries quickly.',
      },
      {
        title: 'Custom Web Applications & MVPs',
        description:
          'Pragmatic Next.js and Laravel development focused on core user workflows first, with clean code ready for iteration.',
      },
      {
        title: 'Lean Operations Automation',
        description:
          'Automate onboarding, enquiry tracking, notifications, and reporting so a lean team operates like a much larger company.',
      },
      {
        title: 'Ongoing Technical Partnership',
        description:
          'Dependable post-launch support, hosting management, security updates, and technical guidance as your business evolves.',
      },
    ],
    practicalUseCases: [
      'New Omani SMEs launching their first professional digital presence and enquiry funnel',
      'Founders building a SaaS tool, marketplace, or booking platform MVP',
      'Growing small businesses consolidating scattered tools into a reliable web + automation stack',
    ],
    recommendedDivisions: ['technology-it', 'digital-commerce', 'business-automation', 'digital-marketing'],
    faqs: [
      {
        question: 'Can we work in phases so we manage our budget carefully?',
        answer:
          'Yes. We regularly structure engagements into clear phases—starting with your highest-impact foundation (such as a conversion-ready website or core MVP) and layering on e-commerce, automation, or extra modules as traction grows.',
      },
      {
        question: 'Will you help us choose practical tools instead of building everything from scratch?',
        answer:
          'Always. We recommend off-the-shelf tools wherever they save you time and cost, and reserve custom engineering for the workflows that truly differentiate your business.',
      },
    ],
    seo: {
      title: 'Digital Solutions & MVP Development for Startups & SMEs in Oman',
      description:
        'Practical websites, custom web apps, workflow automation, and ongoing technical support designed for startups and SMEs in Oman and the GCC.',
      keywords: [
        'Digital Solutions for SMEs Oman',
        'Startup MVP Development Oman',
        'Custom Web App Oman',
        'SME Technology Partner Muscat',
      ],
    },
  },
];

export function getIndustryBySlug(slug: string): IndustryProfile | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
