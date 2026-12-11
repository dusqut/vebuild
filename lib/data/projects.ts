import type { ServiceDivisionId } from '../config/enquiry';

export interface CaseStudy {
  slug: string;
  name: string;
  clientOrType: string;
  industry: string;
  industrySlug: string;
  divisionSlugs: Array<Exclude<ServiceDivisionId, 'multiple-or-unsure'>>;
  projectKind: 'Client Project' | 'Internal Product';
  status: 'Live' | 'In Progress' | 'Draft';
  /**
   * Only set published: true for genuine projects authorised for public display.
   */
  published: boolean;
  featuredOnHome: boolean;
  shortDescription: string;
  background: string;
  challenge: string;
  solution: string;
  servicesDelivered: string[];
  technologies: string[];
  keyFeatures: string[];
  /**
   * Only include factual, verified outcomes—never fabricated metrics.
   */
  verifiedOutcomes: string[];
  liveUrl?: string;
  liveUrlLabel?: string;
  internalRoute?: string;
  visualTheme: 'hospitality' | 'travel' | 'platform' | 'utility' | 'commerce';
  visualHighlights: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'glen-falls-rest',
    name: 'Glen Falls Rest',
    clientOrType: 'Glen Falls Rest — Hospitality Property',
    industry: 'Restaurants & Hospitality',
    industrySlug: 'hospitality',
    divisionSlugs: ['digital-commerce', 'digital-marketing'],
    projectKind: 'Client Project',
    status: 'Live',
    published: true,
    featuredOnHome: true,
    shortDescription:
      'A mobile-responsive hospitality website built to present accommodation offerings clearly and make it easy for guests to explore rooms and enquire directly.',
    background:
      'Glen Falls Rest is a hospitality accommodation property in Nuwara Eliya, Sri Lanka, welcoming leisure and international travellers looking for comfortable stays in the hill country.',
    challenge:
      'Travellers researching accommodation online often rely on third-party booking portals where properties have limited control over brand presentation and direct guest communication. Glen Falls Rest needed an official web presence that reflected the property accurately and made direct enquiries straightforward on mobile devices.',
    solution:
      'VeBuild designed and built a clean, responsive hospitality website focused on clear room presentation, property highlights, local surroundings, and accessible contact pathways so prospective guests can review details and reach the property directly.',
    servicesDelivered: [
      'Responsive hospitality website design & development',
      'Property and accommodation showcase structure',
      'Mobile usability and performance optimisation',
      'On-page SEO structure and direct enquiry pathways',
    ],
    technologies: ['React', 'Next.js', 'Responsive CSS', 'On-Page SEO'],
    keyFeatures: [
      'Clean mobile-first layout tailored for travellers browsing on smartphones',
      'Structured presentation of property amenities, atmosphere, and location context',
      'Direct guest contact and booking enquiry pathways',
      'Fast-loading pages with organised navigation',
    ],
    verifiedOutcomes: [
      'Live official brand website operating at glenfallsrest.com',
      'Direct online presence complementing third-party accommodation listings',
    ],
    liveUrl: 'https://glenfallsrest.com/',
    liveUrlLabel: 'Visit glenfallsrest.com',
    visualTheme: 'hospitality',
    visualHighlights: [
      'Accommodation & Property Showcase',
      'Direct Guest Enquiry Flow',
      'Mobile-Optimised Traveller UX',
    ],
  },
  {
    slug: 'jetsera',
    name: 'Jetsera',
    clientOrType: 'Jetsera — Travel & Itinerary Platform',
    industry: 'Restaurants & Hospitality',
    industrySlug: 'hospitality',
    divisionSlugs: ['digital-commerce', 'technology-it'],
    projectKind: 'Client Project',
    status: 'Live',
    published: true,
    featuredOnHome: true,
    shortDescription:
      'A web platform designed for travel discovery, destination guides, and structured itinerary planning with a clean, navigable user experience.',
    background:
      'Jetsera is a travel planning and destination discovery platform focused on curated itineraries, practical regional insights, and travel guidance.',
    challenge:
      'Travel content and itinerary information can quickly become overwhelming when poorly organised. The platform needed a structured web architecture capable of presenting destination information cleanly while remaining fast and readable across desktop and mobile devices.',
    solution:
      'VeBuild developed a structured web application architecture enabling organised destination presentation, smooth navigation across travel guides, and responsive performance for travellers planning trips online.',
    servicesDelivered: [
      'Web platform architecture & frontend engineering',
      'Structured destination and itinerary content layout',
      'Responsive mobile and desktop experience',
      'Performance optimisation and deployment setup',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Modern Web Stack'],
    keyFeatures: [
      'Clear navigation for browsing destination insights and curated trip structures',
      'Responsive typography and reading experience across mobile and desktop',
      'Search-friendly page structure ready for ongoing destination content expansion',
    ],
    verifiedOutcomes: [
      'Live web platform accessible at jetsera.com',
      'Scalable content structure supporting ongoing destination guides and itineraries',
    ],
    liveUrl: 'https://jetsera.com/',
    liveUrlLabel: 'Visit jetsera.com',
    visualTheme: 'travel',
    visualHighlights: [
      'Curated Itinerary Architecture',
      'Structured Destination Guides',
      'Fast Responsive Web Delivery',
    ],
  },
  {
    slug: 'digimind',
    name: 'DigiMind',
    clientOrType: 'DigiMind — Digital Services Platform',
    industry: 'Startups & SMEs',
    industrySlug: 'startups-smes',
    divisionSlugs: ['digital-commerce', 'technology-it'],
    projectKind: 'Client Project',
    status: 'Live',
    published: true,
    featuredOnHome: true,
    shortDescription:
      'A streamlined digital services website built with clear service hierarchy, responsive UI components, and direct customer contact flows.',
    background:
      'DigiMind required a modern, clear web presence to communicate its digital offerings cleanly and direct prospective customers toward enquiries.',
    challenge:
      'Service-focused digital platforms need to explain what they offer within seconds—especially to first-time mobile visitors—without burying key actions beneath cluttered layouts.',
    solution:
      'VeBuild implemented a clean, focused web presence with structured service sections, crisp visual hierarchy, and accessible contact actions designed for clarity and fast loading.',
    servicesDelivered: [
      'Custom web design & frontend development',
      'Service presentation and conversion layout',
      'Responsive optimisation across devices',
      'Production deployment and technical setup',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: [
      'Focused service hierarchy communicating value clearly on landing',
      'Mobile-first responsive layout with fast initial page render',
      'Streamlined contact and customer enquiry access',
    ],
    verifiedOutcomes: [
      'Live production website operating at digimind.top',
      'Clean, maintainable codebase structured for iterative updates',
    ],
    liveUrl: 'https://digimind.top/',
    liveUrlLabel: 'Visit digimind.top',
    visualTheme: 'platform',
    visualHighlights: [
      'Structured Service Presentation',
      'Clean Conversion Pathways',
      'Responsive Web Architecture',
    ],
  },
  {
    slug: 'qr-business-card-generator',
    name: 'VeBuild QR Business Card Generator',
    clientOrType: 'VeBuild Internal Product & Demonstration',
    industry: 'Startups & SMEs',
    industrySlug: 'startups-smes',
    divisionSlugs: ['technology-it', 'business-automation'],
    projectKind: 'Internal Product',
    status: 'Live',
    published: true,
    featuredOnHome: true,
    shortDescription:
      'An internal VeBuild web utility that generates standards-compliant vCard QR codes and downloadable digital business cards entirely in the browser.',
    background:
      'Built internally by VeBuild as a practical utility and technical demonstration for SME owners, sales reps, and professionals who want quick digital contact sharing without paid subscriptions.',
    challenge:
      'Many online QR business card tools require account creation, place watermarks on downloads, or expire dynamic links behind recurring paywalls.',
    solution:
      'VeBuild engineered a client-side React & HTML5 Canvas web application that generates static vCard QR codes and exports print-ready or digital dark and minimal business card PNGs directly on the user’s device.',
    servicesDelivered: [
      'Interactive React & Next.js web application development',
      'Client-side vCard 3.0 encoding and QR canvas generation',
      'Dynamic HTML5 Canvas business card rendering & PNG export',
      'Mobile-responsive utility interface',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'HTML5 Canvas', 'qrcode.react'],
    keyFeatures: [
      'Instant vCard QR generation including phone, email, company, website, and social links',
      'Two downloadable business card layouts (Dark and Minimal) rendered client-side',
      'Zero sign-up required—contact data stays in the browser',
      'Available live as a free utility under VeBuild Tools',
    ],
    verifiedOutcomes: [
      'Live, functional internal utility hosted directly on VeBuild (/tools/qr-generator)',
      'Demonstrates VeBuild’s frontend engineering, browser Canvas rendering, and UX capabilities',
    ],
    internalRoute: '/tools/qr-generator',
    liveUrlLabel: 'Open Live QR Generator Tool',
    visualTheme: 'utility',
    visualHighlights: [
      'Client-Side vCard QR Engine',
      'HTML5 Canvas Card Exporter',
      'Zero-Subscription SME Utility',
    ],
  },
  /**
   * DRAFT / PENDING OWNER APPROVAL:
   * Set published: true and add verified live URL, screenshots, and completed scope
   * details once Muscat Fragrances is authorised for public case-study display.
   */
  {
    slug: 'muscat-fragrances',
    name: 'Muscat Fragrances',
    clientOrType: 'Pending Owner Verification & Public Display Approval',
    industry: 'Retail & E-Commerce',
    industrySlug: 'retail-ecommerce',
    divisionSlugs: ['digital-commerce'],
    projectKind: 'Client Project',
    status: 'Draft',
    published: false,
    featuredOnHome: false,
    shortDescription:
      'Draft case study placeholder — awaiting owner confirmation of live scope, screenshots, and permission for public publication.',
    background:
      'Pending owner input: confirm project summary, launch status, and authorised public description.',
    challenge: 'Pending owner input.',
    solution: 'Pending owner input.',
    servicesDelivered: ['Digital Commerce'],
    technologies: ['Next.js'],
    keyFeatures: ['Pending verified list of completed features.'],
    verifiedOutcomes: [],
    visualTheme: 'commerce',
    visualHighlights: ['Awaiting Owner Approval'],
  },
];

export function getPublishedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES.filter((p) => p.published);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES.filter((p) => p.published && p.featuredOnHome);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((p) => p.slug === slug && p.published);
}

export function getCaseStudiesBySlugs(slugs: string[]): CaseStudy[] {
  return slugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((item): item is CaseStudy => Boolean(item));
}
