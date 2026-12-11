import type { ServiceDivisionId } from '../config/enquiry';

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  divisionSlug: Exclude<ServiceDivisionId, 'multiple-or-unsure'>;
  publishedAt: string;
  readTime: string;
  author: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: InsightSection[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'website-development-guide-for-smes-in-oman',
    title: 'What a Business Website in Oman Needs to Actually Generate Enquiries',
    excerpt:
      'Many SME websites look acceptable on desktop yet bring zero enquiries. Here are the practical fundamentals—from mobile speed to WhatsApp and local SEO—that turn visitors into real leads.',
    category: 'Digital Commerce',
    divisionSlug: 'digital-commerce',
    publishedAt: '2026-11-15',
    readTime: '6 min read',
    author: 'Ravindu de Zoysa',
    keywords: [
      'Website Development Oman',
      'Web Design Muscat',
      'Digital Solutions for SMEs Oman',
    ],
    keyTakeaways: [
      'Visitors decide within seconds whether you serve their market and solve their problem—clarity beats decorative animations.',
      'Most local business research in Oman happens on mobile phones; WhatsApp and short quote forms must be effortless on small screens.',
      'Every enquiry should be captured in a structured record—not lost in a personal inbox or chat thread.',
    ],
    sections: [
      {
        heading: 'Why Many SME Websites Fail to Bring Enquiries',
        paragraphs: [
          'Across Oman and the wider GCC, many capable businesses invest in a website only to feel disappointed six months later when the site brings almost no calls or quote requests. In most cases, the issue is not that websites no longer work—it is that the website was built like an online brochure instead of a practical business tool.',
          'Common symptoms include vague headlines that do not state what the business actually sells, heavy visual effects that load slowly over mobile networks, broken contact forms, and no clear next step for a customer who is ready to talk.',
        ],
      },
      {
        heading: 'Five Practical Essentials for a Lead-Generating Business Website',
        paragraphs: [
          'Whether you run a showroom in Muscat, a professional consultancy, or a regional trading business, a high-performing SME website gets five basics right before worrying about complex features:',
        ],
        bullets: [
          'Clear positioning above the fold: State what you do, who you serve, and how to contact you within the first screen on mobile.',
          'Dedicated pages for core services: Grouping everything onto a single generic page weakens both visitor clarity and Google search visibility.',
          'Structured quote intake alongside WhatsApp: Give decisive buyers a quick WhatsApp option while offering formal quote forms for detailed business requests.',
          'Fast mobile loading and clean typography: Avoid oversized uncompressed images and heavy scripts that frustrate smartphone visitors.',
          'Accurate Google Business Profile alignment: Ensure your website services, contact phone, and location match what customers see on Google Maps.',
        ],
      },
      {
        heading: 'Designing With Future Arabic Support in Mind',
        paragraphs: [
          'Even if you launch in English first to move quickly and control initial costs, your website architecture should not make bilingual expansion painful later. Using clean semantic layouts, logical spacing, and structured content files makes adding Arabic (RTL) straightforward when your business is ready.',
        ],
      },
      {
        heading: 'Start With a Clear Business Goal, Not a Feature Wishlist',
        paragraphs: [
          'Before requesting quotes for website development in Oman, write down the single action you most want visitors to take—such as submitting an RFQ, booking a consultation, or ordering from a catalogue. Every page, button, and form should support that practical outcome.',
        ],
      },
    ],
  },
  {
    slug: 'ecommerce-and-whatsapp-ordering-for-oman-retailers',
    title: 'Online Store vs. WhatsApp Ordering: Choosing the Right Digital Commerce Setup in Oman',
    excerpt:
      'Not every retailer needs an enterprise e-commerce build on day one—and not every merchant can scale on Instagram DMs alone. Learn how to pick the right commerce model for your store.',
    category: 'Digital Commerce',
    divisionSlug: 'digital-commerce',
    publishedAt: '2026-11-22',
    readTime: '5 min read',
    author: 'Ravindu de Zoysa',
    keywords: [
      'E-commerce Development Oman',
      'Online Store Oman',
      'WhatsApp Ordering Oman',
    ],
    keyTakeaways: [
      'A searchable online product catalogue paired with WhatsApp checkout is often the fastest upgrade from manual Instagram DM orders.',
      'Full e-commerce with online card payment shines when you have standardised SKUs, clear delivery rates, and repeat orders.',
      'Factor in third-party gateway fees, delivery logistics, and catalogue maintenance before choosing your platform.',
    ],
    sections: [
      {
        heading: 'The Reality of Social Commerce in Oman',
        paragraphs: [
          'Many retailers, boutiques, restaurants, and home-grown brands in Oman start selling effectively on Instagram and WhatsApp. Early on, personal chats feel simple and direct. As order volume increases, however, staff end up answering the same price and delivery questions dozens of times a day while manually copying addresses and item names.',
        ],
      },
      {
        heading: 'Option 1: Digital Product Catalogue + Structured WhatsApp Ordering',
        paragraphs: [
          'If your products involve customisation, variable sizing, bulk pricing, or buyers who strongly prefer confirming via chat, a fast online product catalogue with prefilled WhatsApp enquiry or cart messages removes 80% of repetitive back-and-forth without forcing a complex checkout.',
        ],
        bullets: [
          'Buyers browse organised categories, photos, and clear specifications on mobile.',
          'Clicking "Order via WhatsApp" sends a structured message containing the exact product name and variant.',
          'Lower initial launch complexity and minimal recurring software fees.',
        ],
      },
      {
        heading: 'Option 2: Full E-Commerce Store With Online Payments',
        paragraphs: [
          'If you carry standardised products with fixed pricing and want customers to pay and confirm orders at any hour without waiting for a reply, a full online store is the stronger long-term asset.',
        ],
        bullets: [
          'Automated order confirmations, inventory updates, and clear delivery zone rules across Oman.',
          'Supports online card payments (through approved regional or international gateways) alongside cash-on-delivery where appropriate.',
          'Gives you clean sales records and customer order history that you own.',
        ],
      },
      {
        heading: 'Plan for Ongoing Costs Honestly',
        paragraphs: [
          'Whichever route you choose, make sure your budget accounts for hosting, domain renewals, payment gateway transaction percentages, and courier coordination—and choose a solution your team can realistically update every week.',
        ],
      },
    ],
  },
  {
    slug: 'practical-business-automation-for-growing-smes',
    title: '5 Repetitive Workflows Oman SMEs Can Automate Without Replacing Their Team',
    excerpt:
      'Business automation does not have to mean expensive enterprise software. Here are five practical workflows that save hours each week and prevent missed customer enquiries.',
    category: 'Business Automation & AI',
    divisionSlug: 'business-automation',
    publishedAt: '2026-11-29',
    readTime: '6 min read',
    author: 'Ravindu de Zoysa',
    keywords: [
      'Business Automation Oman',
      'Workflow Automation SMEs',
      'Digital Solutions for SMEs Oman',
    ],
    keyTakeaways: [
      'Good automation eliminates copy-paste busywork so your existing team can spend more time closing deals and serving customers.',
      'Start with enquiry capture and follow-up—the workflow closest to revenue.',
      'Simple, well-connected tools almost always outperform over-engineered enterprise suites for SMEs.',
    ],
    sections: [
      {
        heading: 'Automation Is About Consistency, Not Complexity',
        paragraphs: [
          'When business owners hear "automation and AI," they often picture costly enterprise systems that take months to configure. In reality, the highest-return automations for SMEs are straightforward, dependable workflows that remove repetitive copying, forgetting, and manual chasing.',
        ],
      },
      {
        heading: 'Five High-Impact Workflows Worth Automating First',
        paragraphs: [
          'If your team handles steady weekly enquiries, orders, or client projects, these five areas typically pay back effort fastest:',
        ],
        bullets: [
          '1. Centralised Enquiry Capture & Instant Alerts: Automatically save website quote forms to a lead database and alert your team via email or Telegram in seconds.',
          '2. Instant Customer Acknowledgements: Send a polite, informative confirmation email with a reference number the moment a prospect submits a request.',
          '3. Structured Lead Pipeline Tracking: Move leads cleanly through New, Contacted, Qualified, Proposal Sent, Won, and Lost instead of digging through chat history.',
          '4. Scheduled Follow-Up Reminders: Ensure warm quotes receive timely follow-up rather than going quiet during busy weeks.',
          '5. Guardrailed FAQ & Pre-Qualification Assistants: Answer common questions about hours, locations, and service scope automatically while routing genuine buyers to your staff.',
        ],
      },
      {
        heading: 'Keep Running Costs Lean',
        paragraphs: [
          'Before subscribing to five overlapping SaaS platforms, map your exact process on paper. Often a focused web form, lightweight database, and clean notification pipeline covers 90% of what an SME needs at a fraction of the monthly software cost.',
        ],
      },
    ],
  },
  {
    slug: 'website-maintenance-security-checklist-for-businesses',
    title: 'Why Ongoing Website Maintenance Matters After Launch',
    excerpt:
      'Launching a website is the start of its business life, not the finish line. A practical checklist covering security patches, form testing, speed, and backups for SME owners.',
    category: 'Technology & IT',
    divisionSlug: 'technology-it',
    publishedAt: '2026-12-03',
    readTime: '5 min read',
    author: 'Ravindu de Zoysa',
    keywords: [
      'Website Maintenance Oman',
      'Custom Software Development Oman',
      'Website Security Oman',
    ],
    keyTakeaways: [
      'Silent contact-form failures are one of the most expensive hidden problems on neglected SME websites.',
      'Regular dependency updates, SSL renewals, backups, and Core Web Vitals checks protect both uptime and search rankings.',
      'Always keep domains, source code repositories, and hosting clearly documented under your business ownership.',
    ],
    sections: [
      {
        heading: 'The Hidden Cost of "Build and Forget" Websites',
        paragraphs: [
          'Many businesses treat a website as a one-time expense—launching it and then not checking under the hood for two years. Over time, email credentials expire, third-party scripts break, packages accumulate security vulnerabilities, and phone numbers or offers go out of date.',
          'Worst of all, a broken contact form or expired integration often fails silently: prospective customers submit enquiries that never arrive, and the business assumes demand is slow.',
        ],
      },
      {
        heading: 'A Practical Monthly Maintenance Checklist',
        paragraphs: [
          'Whether handled internally or through a structured Website Maintenance & Support plan, every business website should be checked against these essentials:',
        ],
        bullets: [
          'End-to-end form and WhatsApp link verification to confirm enquiries reach the right inbox and lead log.',
          'Framework, library, and security patch updates applied safely and tested before production release.',
          'Automated backups of databases and key configuration so recovery is predictable.',
          'SSL certificate, DNS, and domain renewal tracking to prevent avoidable downtime.',
          'Performance and mobile layout checks after adding new images, pages, or tracking scripts.',
        ],
      },
      {
        heading: 'Own Your Digital Assets Clearly',
        paragraphs: [
          'A reliable technology partner never holds your domain or codebase hostage. Keep a simple internal record of your domain registrar, hosting provider, email settings, and analytics accounts so your company always retains full control.',
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug);
}
