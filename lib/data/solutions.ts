import type { ServiceDivisionId } from '../config/enquiry';

export type SolutionIconKey = 'commerce' | 'automation' | 'marketing' | 'technology';

export interface SolutionServiceItem {
  title: string;
  description: string;
}

export interface SolutionOutcome {
  title: string;
  detail: string;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionDivision {
  slug: Exclude<ServiceDivisionId, 'multiple-or-unsure'>;
  order: number;
  icon: SolutionIconKey;
  badge: string;
  title: string;
  shortTitle: string;
  primaryMessage: string;
  cardSummary: string;
  cardBenefits: string[];
  heroHeadline: string;
  heroSubheadline: string;
  problemsIntro: string;
  problemsSolved: string[];
  servicesIncluded: SolutionServiceItem[];
  outcomes: SolutionOutcome[];
  relevantIndustrySlugs: string[];
  useCases: Array<{ sector: string; scenario: string }>;
  relatedProjectSlugs: string[];
  faqs: SolutionFaq[];
  ctaHeadline: string;
  ctaDescription: string;
  whatsappPrefill: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const SOLUTION_DIVISIONS: SolutionDivision[] = [
  {
    slug: 'digital-commerce',
    order: 1,
    icon: 'commerce',
    badge: 'Primary Growth Division',
    title: 'Digital Commerce',
    shortTitle: 'Digital Commerce',
    primaryMessage:
      'Build a professional digital presence that helps your business attract customers and generate sales.',
    cardSummary:
      'Conversion-focused business websites, e-commerce stores, digital catalogues, and WhatsApp-enabled ordering designed for how customers buy in Oman.',
    cardBenefits: [
      'Credible mobile-first business websites and online stores',
      'Online product catalogues and digital ordering flows',
      'Payment gateway and WhatsApp enquiry integration',
    ],
    heroHeadline:
      'Turn Website Visitors Into Enquiries, Orders, and Repeat Customers.',
    heroSubheadline:
      'Whether you need a credible corporate website, a full e-commerce store, or a structured digital catalogue connected to WhatsApp, we build fast, practical digital commerce systems for businesses in Oman and the GCC.',
    problemsIntro:
      'Many capable SMEs rely exclusively on Instagram messages or outdated websites that fail to convert buyers who are ready to enquire or order.',
    problemsSolved: [
      'Potential customers search for your business online and cannot find a clear, trustworthy website.',
      'Your existing site looks dated on mobile phones, loads slowly, or does not guide visitors to enquire.',
      'Customers keep asking for prices and availability on WhatsApp because your products are not organised in a browsable catalogue.',
      'Checkout friction or missing local payment options cause online buyers to abandon orders.',
      'Campaign traffic from social media or ads lands on a generic homepage instead of a focused conversion page.',
    ],
    servicesIncluded: [
      {
        title: 'Business Website Development',
        description:
          'Structured, mobile-first company websites built to establish credibility, explain your services clearly, and capture qualified enquiries.',
      },
      {
        title: 'E-Commerce Website Development',
        description:
          'Complete online stores with product variants, stock visibility, delivery zones, order confirmations, and manageable admin dashboards.',
      },
      {
        title: 'Online Product Catalogues',
        description:
          'Fast, searchable digital catalogues for retail, wholesale, and showroom businesses where buyers browse items and request quotes or order directly.',
      },
      {
        title: 'Digital Ordering Systems',
        description:
          'Streamlined ordering experiences for restaurants, cafes, bakeries, and local merchants looking to reduce manual order errors.',
      },
      {
        title: 'Payment Gateway Integration',
        description:
          'Integration with supported Oman, GCC, and international online payment gateways alongside cash-on-delivery or invoice workflows where required.',
      },
      {
        title: 'WhatsApp Integration',
        description:
          'Context-aware WhatsApp ordering and enquiry buttons that prefill product names, service interest, or order summaries for faster sales conversations.',
      },
      {
        title: 'Website Redesign & Optimisation',
        description:
          'Rebuilding underperforming websites for cleaner structure, faster load speeds, stronger mobile usability, and better enquiry conversion.',
      },
      {
        title: 'Campaign & Business Landing Pages',
        description:
          'Dedicated landing pages tailored for specific offers, seasonal promotions, or paid ad campaigns so your marketing spend converts effectively.',
      },
    ],
    outcomes: [
      {
        title: 'A stronger first impression',
        detail:
          'Present your company with the clarity and polish buyers expect when evaluating a supplier or retailer online.',
      },
      {
        title: 'Clear paths to enquire or buy',
        detail:
          'Every key page guides visitors toward a quote request, direct checkout, or structured WhatsApp message.',
      },
      {
        title: 'Mobile-first speed and usability',
        detail:
          'Designed primarily for smartphone visitors across Oman and the GCC without bloated scripts or slow templates.',
      },
      {
        title: 'Future-ready for Arabic & growth',
        detail:
          'Built with clean architecture that can expand to bilingual Arabic/English support and new product lines later.',
      },
    ],
    relevantIndustrySlugs: [
      'retail-ecommerce',
      'hospitality',
      'professional-services',
      'distribution',
    ],
    useCases: [
      {
        sector: 'Retail & Specialty Stores',
        scenario:
          'Launch an online store with structured categories, delivery fee rules across Muscat and Oman governorates, online card checkout, and WhatsApp order assistance.',
      },
      {
        sector: 'Hospitality & Accommodation',
        scenario:
          'Present rooms, amenities, menus, and direct booking enquiries cleanly so guests can trust and contact your property without third-party confusion.',
      },
      {
        sector: 'Wholesale & Distributors',
        scenario:
          'Replace static PDF price sheets with a searchable online catalogue where trade buyers select items and submit structured quote requests.',
      },
    ],
    relatedProjectSlugs: ['glen-falls-rest', 'jetsera'],
    faqs: [
      {
        question: 'Can you integrate payment gateways that work for businesses in Oman?',
        answer:
          'Yes. Depending on your business registration and merchant account eligibility, we integrate regional and international payment gateways (such as Thawani, PayTabs, Telr, Stripe, or bank-provided gateways) alongside cash-on-delivery or bank transfer workflows.',
      },
      {
        question: 'Do I need a full e-commerce store, or is a digital catalogue with WhatsApp enough?',
        answer:
          'It depends on how your customers currently buy. If you sell standardised items with fixed prices and delivery, a full online store works well. If your pricing varies by quantity or customers prefer confirming details first, an online catalogue connected to WhatsApp and quote forms is often faster and more practical to start with.',
      },
      {
        question: 'Can my team update products, prices, and pages after launch?',
        answer:
          'Yes. We structure websites and stores so routine updates—such as product listings, prices, offers, and contact details—can be managed cleanly without needing a developer for every small change, and we also offer ongoing maintenance plans if you prefer us to handle updates.',
      },
      {
        question: 'Will the website be ready for Arabic in the future?',
        answer:
          'Yes. We build using clean layouts and translation-ready structures so English can launch first and Arabic (RTL) can be added cleanly when you are ready.',
      },
    ],
    ctaHeadline: 'Planning a New Website or Online Store?',
    ctaDescription:
      'Share your business model and goals. We will recommend a practical digital commerce scope without overcomplicating your launch.',
    whatsappPrefill:
      'Hello VeBuild, I would like to discuss a website or online store project for my business.',
    seo: {
      title: 'Digital Commerce & E-Commerce Development in Oman',
      description:
        'Business website development, e-commerce stores, digital product catalogues, payment gateways, and WhatsApp ordering solutions for SMEs in Oman and the GCC.',
      keywords: [
        'Website Development Oman',
        'Web Design Muscat',
        'E-commerce Development Oman',
        'Online Store Oman',
        'WhatsApp Ordering System Oman',
      ],
    },
  },
  {
    slug: 'business-automation',
    order: 2,
    icon: 'automation',
    badge: 'Operational Efficiency',
    title: 'Business Automation & AI',
    shortTitle: 'Business Automation & AI',
    primaryMessage:
      'Reduce repetitive work, improve efficiency, and give your team more time to focus on business growth.',
    cardSummary:
      'Practical workflow automation, enquiry tracking, CRM setup, automated follow-ups, AI-assisted support, and clear management dashboards.',
    cardBenefits: [
      'Capture and route every customer enquiry automatically',
      'Connect spreadsheets, CRM, email, and WhatsApp workflows',
      'Save staff hours on repetitive admin and reporting',
    ],
    heroHeadline:
      'Stop Losing Enquiries and Staff Hours to Manual, Repetitive Tasks.',
    heroSubheadline:
      'We design practical workflow automations, CRM setups, and AI-assisted customer response tools that connect your existing business apps and keep operations running reliably.',
    problemsIntro:
      'Growing SMEs rarely suffer from a lack of effort—they suffer from disconnected messages, spreadsheets, and manual handoffs that break down as enquiry volume grows.',
    problemsSolved: [
      'Customer enquiries arrive across WhatsApp, website forms, Instagram, and email—and important leads fall through the cracks.',
      'Staff spend hours every week copying the same customer details between forms, spreadsheets, invoices, and chat apps.',
      'Follow-ups depend on memory instead of structured reminders, causing warm prospects to go cold.',
      'Business owners lack a single, up-to-date view of incoming enquiries, open quotes, or order pipelines.',
      'Teams answer the same basic customer questions repeatedly instead of focusing on high-value sales and service.',
    ],
    servicesIncluded: [
      {
        title: 'Business Workflow Automation',
        description:
          'Automate repetitive multi-step tasks—from form submission to internal task creation, notifications, document generation, and status updates.',
      },
      {
        title: 'Customer Enquiry Automation',
        description:
          'Automatically log incoming enquiries into a central system, trigger instant acknowledgements, and alert the right person via email or messaging.',
      },
      {
        title: 'CRM Implementation & Customisation',
        description:
          'Set up clean, right-sized lead and customer pipelines (using lean CRM tools or custom portals) matched to how your team actually sells.',
      },
      {
        title: 'Automated Customer Follow-Ups',
        description:
          'Structured post-enquiry acknowledgements, appointment reminders, quote follow-up schedules, and post-service check-ins.',
      },
      {
        title: 'AI-Powered Customer Support Solutions',
        description:
          'Practical, guardrailed AI assistants trained on your approved services, FAQs, and catalogue to answer routine questions and hand off qualified leads to humans.',
      },
      {
        title: 'Business Dashboards & Reporting',
        description:
          'Clear operational dashboards summarising enquiries, conversion stages, service demand, and key business metrics without manual spreadsheet compiling.',
      },
      {
        title: 'Business Application Integration',
        description:
          'Connect your website, e-commerce store, CRM, accounting software, Google Workspace / Microsoft 365, and messaging channels cleanly.',
      },
      {
        title: 'Repetitive Task Automation',
        description:
          'Identify everyday bottlenecks in admin, order intake, and internal reporting and replace error-prone manual steps with dependable scripts and workflows.',
      },
    ],
    outcomes: [
      {
        title: 'Faster response to every lead',
        detail:
          'Customers receive immediate acknowledgement while your team gets structured lead details in one place.',
      },
      {
        title: 'Fewer manual copy-paste errors',
        detail:
          'Data flows accurately between your website, CRM, spreadsheets, and notifications without duplicate entry.',
      },
      {
        title: 'Clearer visibility for leadership',
        detail:
          'Know how many enquiries arrived this week, which services are most requested, and which quotes need follow-up.',
      },
      {
        title: 'Lean tools with controlled running costs',
        detail:
          'We recommend practical, cost-effective automation stacks rather than locking SMEs into bloated enterprise subscriptions.',
      },
    ],
    relevantIndustrySlugs: [
      'professional-services',
      'distribution',
      'retail-ecommerce',
      'startups-smes',
    ],
    useCases: [
      {
        sector: 'Service Firms & Agencies',
        scenario:
          'Website and campaign enquiries are captured in a structured lead board, trigger instant email/Telegram alerts, send a client acknowledgement, and schedule follow-up reminders.',
      },
      {
        sector: 'Distributors & Trading Companies',
        scenario:
          'Standardise RFQ intake from trade buyers, route requests to the right account handler, and track proposal status from New to Won.',
      },
      {
        sector: 'Retail & Hospitality Teams',
        scenario:
          'Automate routine FAQ handling for hours, locations, menus, and delivery policies while escalating custom orders directly to staff.',
      },
    ],
    relatedProjectSlugs: ['digimind', 'qr-business-card-generator'],
    faqs: [
      {
        question: 'Do we need expensive enterprise software to automate our workflows?',
        answer:
          'No. Many impactful SME automations can be built using lightweight, low-cost tools or custom Next.js/API integrations connected to software you already use (such as Google Sheets, email, Telegram, WhatsApp links, or an entry-level CRM). We always explain ongoing third-party subscription costs upfront before building.',
      },
      {
        question: 'How do you make sure AI customer support does not give wrong answers?',
        answer:
          'We design AI assistants with clear boundaries: they draw only from approved business documentation (services, policies, hours, product details), avoid making unauthorised pricing or legal promises, and seamlessly escalate enquiries to your human team when needed.',
      },
      {
        question: 'Can we start with one workflow and expand later?',
        answer:
          'Yes—and we strongly recommend it. Starting with your highest-friction bottleneck (such as lead capture and follow-up) lets your team see immediate value before expanding automation to other departments.',
      },
    ],
    ctaHeadline: 'Want to Automate Repetitive Work in Your Business?',
    ctaDescription:
      'Tell us which manual tasks slow your team down each week. We will map out a practical, step-by-step automation plan.',
    whatsappPrefill:
      'Hello VeBuild, I would like to discuss business workflow automation or CRM setup for my company.',
    seo: {
      title: 'Business Automation & AI Solutions in Oman',
      description:
        'Workflow automation, customer enquiry automation, CRM setup, AI-assisted support, and business dashboards tailored for SMEs in Oman.',
      keywords: [
        'Business Automation Oman',
        'Workflow Automation SMEs Oman',
        'CRM Implementation Oman',
        'AI Customer Support Oman',
        'Digital Solutions for SMEs Oman',
      ],
    },
  },
  {
    slug: 'digital-marketing',
    order: 3,
    icon: 'marketing',
    badge: 'Visibility & Brand Presence',
    title: 'Digital Marketing & Content',
    shortTitle: 'Digital Marketing & Content',
    primaryMessage:
      'Help your business become more visible, communicate professionally, and reach more potential customers.',
    cardSummary:
      'Search engine optimisation (SEO), Google Business Profile optimisation, social content planning, product visuals, and promotional reels.',
    cardBenefits: [
      'Improve discoverability on Google Search and Maps in Oman',
      'Consistent, business-ready social content and short-form reels',
      'Professional product visuals and digital catalogues',
    ],
    heroHeadline:
      'Make Your Business Easy to Find, Easy to Trust, and Worth Contacting.',
    heroSubheadline:
      'A strong product or service cannot grow if customers never discover it. We combine practical local SEO, structured content planning, and clean visual assets to strengthen your market visibility.',
    problemsIntro:
      'Many SMEs post irregularly on social media without a clear message, while missing high-intent buyers actively searching Google for services in Muscat and across Oman.',
    problemsSolved: [
      'Competitors appear first on Google Search and Google Maps when local customers look for what you offer.',
      'Your Google Business Profile is incomplete, outdated, or lacks clear categories, photos, and service information.',
      'Social media channels look inconsistent or inactive, making prospective customers unsure whether the business is active and reliable.',
      'Low-quality product photos and unstructured brochures weaken perceived value compared to better-presented competitors.',
      'Marketing activity lacks clear tracking, making it difficult to tell which channels actually generate enquiries.',
    ],
    servicesIncluded: [
      {
        title: 'Search Engine Optimisation (SEO)',
        description:
          'Technical on-page SEO, keyword-aligned service pages, clean metadata, structured data, and local search foundations built for sustainable discoverability.',
      },
      {
        title: 'Google Business Profile Optimisation',
        description:
          'Structured setup and refinement of your Google Business Profile—categories, service listings, descriptions, visuals, and review guidance—to capture local searchers.',
      },
      {
        title: 'Social Media Content Planning',
        description:
          'Practical monthly content calendars, messaging pillars, and post copy aligned with your business goals rather than random posting.',
      },
      {
        title: 'Product Photography & Digital Content',
        description:
          'Clean visual presentation for products, menu items, and services formatted consistently for websites, online stores, and social platforms.',
      },
      {
        title: 'Short-Form Promotional Videos & Reels',
        description:
          'Focused short-form reels and promotional clips designed to showcase products, hospitality spaces, or services clearly on Instagram, TikTok, and LinkedIn.',
      },
      {
        title: 'Digital Catalogues & Promotional Materials',
        description:
          'Well-structured PDF and web-ready catalogues, company profiles, and campaign assets your sales team can share easily via WhatsApp and email.',
      },
      {
        title: 'Online Brand Presence Improvement',
        description:
          'Aligning your website, social profiles, messaging, and visual presentation so every customer touchpoint communicates the same standard of quality.',
      },
    ],
    outcomes: [
      {
        title: 'Stronger local search visibility',
        detail:
          'Capture customers actively searching Google for services and suppliers in Oman rather than relying only on word of mouth.',
      },
      {
        title: 'Cohesive, trustworthy presentation',
        detail:
          'Consistent messaging and clean visuals across your website, Google profile, social feeds, and downloadable brochures.',
      },
      {
        title: 'Content built around enquiries',
        detail:
          'Every campaign asset connects cleanly to a landing page, WhatsApp conversation, or quote form.',
      },
      {
        title: 'Honest measurement without vanity hype',
        detail:
          'Focus on website enquiries, calls, WhatsApp clicks, and search impressions rather than empty follower promises.',
      },
    ],
    relevantIndustrySlugs: [
      'retail-ecommerce',
      'hospitality',
      'professional-services',
      'startups-smes',
    ],
    useCases: [
      {
        sector: 'Restaurants & Cafes',
        scenario:
          'Optimise Google Business Profile for local discovery, pair clean menu photography with short-form reels, and direct viewers straight to digital ordering or reservations.',
      },
      {
        sector: 'Retail Brands',
        scenario:
          'Combine structured product visuals, seasonal campaign landing pages, and clear digital catalogues shareable over WhatsApp.',
      },
      {
        sector: 'B2B & Professional Firms',
        scenario:
          'Publish SEO-structured service pages and educational insights that attract decision-makers searching for qualified local partners.',
      },
    ],
    relatedProjectSlugs: ['glen-falls-rest', 'jetsera'],
    faqs: [
      {
        question: 'Can you guarantee a #1 ranking on Google?',
        answer:
          'No honest agency can guarantee specific Google rankings because search algorithms and market competition continuously change. What we do commit to is sound technical SEO, clear search-aligned page structure, accurate local optimisation, and transparent reporting on visibility and enquiries.',
      },
      {
        question: 'Are paid advertising budgets included in marketing packages?',
        answer:
          'No. Any third-party ad spend (such as Google Ads or Meta Ads), stock licences, or external production costs are billed separately or paid directly to the ad platforms so you always have full transparency and ownership over your accounts.',
      },
      {
        question: 'Can Digital Marketing & Content be combined with a new website?',
        answer:
          'Yes. In fact, combining a new or redesigned website with SEO foundations, Google Business Profile optimisation, and structured visual content usually produces stronger results than treating them separately.',
      },
    ],
    ctaHeadline: 'Ready to Strengthen Your Online Visibility?',
    ctaDescription:
      'Let us review your current website, search visibility, and content presence and suggest practical next steps.',
    whatsappPrefill:
      'Hello VeBuild, I would like to discuss SEO, digital marketing, or content support for my business.',
    seo: {
      title: 'Digital Marketing, SEO & Content Services in Oman',
      description:
        'Local SEO, Google Business Profile optimisation, social content planning, product visuals, and digital catalogues to help Oman SMEs attract qualified customers.',
      keywords: [
        'Digital Marketing Oman',
        'SEO Oman',
        'Google Business Profile Muscat',
        'Content Planning Oman SMEs',
        'Online Brand Presence Oman',
      ],
    },
  },
  {
    slug: 'technology-it',
    order: 4,
    icon: 'technology',
    badge: 'Engineering & Reliability',
    title: 'Technology & IT Solutions',
    shortTitle: 'Technology & IT',
    primaryMessage:
      'Reliable technology solutions that support your business as it grows.',
    cardSummary:
      'Custom web and mobile application development, Laravel & Next.js engineering, cloud deployment, performance tuning, security, and ongoing technical support.',
    cardBenefits: [
      'Custom web applications and internal business software',
      'Next.js, React, TypeScript, and Laravel engineering',
      'Reliable cloud hosting, maintenance, and troubleshooting',
    ],
    heroHeadline:
      'Dependable Software Engineering and Technical Support You Can Build On.',
    heroSubheadline:
      'When off-the-shelf tools no longer fit your operations—or when you need a dependable technical partner to maintain, secure, and speed up your existing systems—VeBuild delivers clean, maintainable engineering.',
    problemsIntro:
      'Businesses often outgrow basic templates or inherit fragile websites and internal tools with no documentation, slow performance, and no one available when something breaks.',
    problemsSolved: [
      'Off-the-shelf SaaS tools do not fit your exact operational workflow or become expensive as your staff count grows.',
      'An existing website or web application is slow, buggy, outdated, or abandoned by a previous developer.',
      'Security updates, SSL certificates, backups, and hosting configurations are neglected until downtime strikes.',
      'Your team needs a custom client portal, booking engine, or mobile companion app built with clean, maintainable code.',
      'You need a practical technical advisor who explains trade-offs clearly without unnecessary complexity.',
    ],
    servicesIncluded: [
      {
        title: 'Custom Web Application Development',
        description:
          'Tailored portals, booking platforms, inventory tools, and operational web software engineered around your specific business rules.',
      },
      {
        title: 'Mobile Application Development',
        description:
          'Cross-platform mobile apps and Progressive Web Apps (PWAs) designed for smooth performance on iOS and Android devices.',
      },
      {
        title: 'Business-Specific Software Solutions',
        description:
          'Internal dashboards, quotation builders, approval workflows, and lightweight ERP-style modules built for lean SME teams.',
      },
      {
        title: 'Laravel & Next.js Development',
        description:
          'Modern full-stack engineering using proven, widely supported frameworks—Next.js, React, TypeScript, Laravel, and PostgreSQL/MySQL.',
      },
      {
        title: 'Cloud Hosting & Deployment',
        description:
          'Reliable deployment pipelines, domain & DNS setup, SSL configuration, and right-sized cloud hosting (Vercel, VPS, or managed cloud) with clear cost visibility.',
      },
      {
        title: 'Website Maintenance & Technical Support',
        description:
          'Structured ongoing care covering dependency updates, uptime checks, bug fixes, backups, and small iterative improvements.',
      },
      {
        title: 'Website Performance Optimisation',
        description:
          'Core Web Vitals audits, image and asset optimisation, caching strategy, and code cleanup to make slow sites fast and responsive.',
      },
      {
        title: 'Security & Technical Troubleshooting',
        description:
          'Resolving broken forms, server errors, spam abuse, misconfigured headers, and access-control vulnerabilities on existing web properties.',
      },
    ],
    outcomes: [
      {
        title: 'Clean, maintainable architecture',
        detail:
          'Well-structured TypeScript, Next.js, or Laravel codebases you actually own and can extend over time.',
      },
      {
        title: 'Faster, more dependable websites',
        detail:
          'Eliminate sluggish page loads, mobile layout bugs, and broken third-party scripts that cost you customers.',
      },
      {
        title: 'Proactive technical peace of mind',
        detail:
          'Structured maintenance retainers mean issues are caught early instead of surprising you during peak business hours.',
      },
      {
        title: 'Transparent infrastructure ownership',
        detail:
          'Your domain, hosting, source repository, and data remain clearly documented and under your business control.',
      },
    ],
    relevantIndustrySlugs: [
      'startups-smes',
      'distribution',
      'professional-services',
      'retail-ecommerce',
    ],
    useCases: [
      {
        sector: 'Startups & Digital Ventures',
        scenario:
          'Build a clean, production-ready web application MVP in Next.js or Laravel with proper authentication, database schema, and scalable hosting.',
      },
      {
        sector: 'Established SMEs',
        scenario:
          'Take over maintenance, security hardening, and performance optimisation of an existing company website or customer portal.',
      },
      {
        sector: 'Operations-Heavy Businesses',
        scenario:
          'Develop a custom internal portal for order tracking, field submissions, or supplier coordination replacing fragile spreadsheets.',
      },
    ],
    relatedProjectSlugs: ['digimind', 'jetsera', 'qr-business-card-generator'],
    faqs: [
      {
        question: 'Can you maintain or fix a website that was built by another developer?',
        answer:
          'Yes. We begin with a short technical audit to inspect the codebase, hosting setup, dependencies, and security posture. From there, we advise honestly whether targeted fixes and maintenance make sense or whether a cleaner rebuild is more cost-effective.',
      },
      {
        question: 'Who owns the source code, domain, and hosting accounts?',
        answer:
          'You do. Upon agreed project completion and payment, custom project code and business assets belong to your company, and we recommend keeping domains and third-party hosting subscriptions under your own business accounts.',
      },
      {
        question: 'What technologies do you specialise in?',
        answer:
          'Our core stack includes Next.js, React, TypeScript, Tailwind CSS, Node.js, Laravel, PHP, PostgreSQL, MySQL, and modern cloud deployment platforms such as Vercel and managed Linux/cloud servers.',
      },
      {
        question: 'Do you offer monthly website maintenance plans in Oman?',
        answer:
          'Yes. Our Website Maintenance & Support plans cover routine updates, security monitoring, backups, performance checks, and agreed monthly support hours—scoped cleanly to your platform and support needs.',
      },
    ],
    ctaHeadline: 'Need a Custom Application or Dependable Technical Support?',
    ctaDescription:
      'Describe what you need to build, fix, or maintain. We will provide a clear technical recommendation and realistic scope.',
    whatsappPrefill:
      'Hello VeBuild, I would like to discuss custom software development or website maintenance support.',
    seo: {
      title: 'Custom Software, Laravel, Next.js & Website Maintenance in Oman',
      description:
        'Custom web and mobile application development, Laravel & Next.js engineering, cloud deployment, performance optimisation, and website maintenance in Oman.',
      keywords: [
        'Custom Software Development Oman',
        'Website Maintenance Oman',
        'Next.js Development Oman',
        'Laravel Development Oman',
        'IT Support & Web Security Oman',
      ],
    },
  },
];

export function getSolutionBySlug(slug: string): SolutionDivision | undefined {
  return SOLUTION_DIVISIONS.find((s) => s.slug === slug);
}
