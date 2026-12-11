export interface ProcessStage {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  whatHappens: string[];
  clientOutput: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    slug: 'discover',
    title: 'Discover',
    shortDescription: 'Understand the business and its challenges.',
    detailedDescription:
      'Before recommending any software, website, or automation, we take time to understand how your business currently wins customers, handles enquiries, and operates day to day.',
    whatHappens: [
      'Review your business goals, target customers, and current bottlenecks',
      'Audit any existing website, social channels, catalogues, or workflows',
      'Identify practical quick wins vs. longer-term investments',
    ],
    clientOutput: 'Clear problem summary and shared priorities.',
  },
  {
    number: '02',
    slug: 'plan',
    title: 'Plan',
    shortDescription: 'Recommend a practical solution and scope.',
    detailedDescription:
      'We translate your business needs into a straightforward, transparent scope—clearly outlining deliverables, timelines, responsibilities, and any third-party hosting or subscription costs.',
    whatHappens: [
      'Define site architecture, user journeys, and required integrations',
      'Confirm realistic milestones, pricing structure, and third-party prerequisites',
      'Agree on content inputs, approval checkpoints, and launch criteria',
    ],
    clientOutput: 'Written scope, timeline, and transparent commercial proposal.',
  },
  {
    number: '03',
    slug: 'build',
    title: 'Build',
    shortDescription: 'Develop, test and deliver the solution.',
    detailedDescription:
      'We build with clean, maintainable technology—sharing progress at structured milestones so there are no surprises at launch, followed by thorough mobile, form, and security testing.',
    whatHappens: [
      'Design and engineer responsive pages, workflows, or custom modules',
      'Configure enquiry forms, notifications, WhatsApp links, and SEO fundamentals',
      'Test across mobile devices, browsers, form delivery, and production deployment',
    ],
    clientOutput: 'Tested, live solution with handover guidance for your team.',
  },
  {
    number: '04',
    slug: 'support',
    title: 'Support',
    shortDescription: 'Provide ongoing assistance and improvements.',
    detailedDescription:
      'Technology works best when it stays healthy and evolves with your business. We offer structured post-launch maintenance, updates, and iterative improvements as your operations grow.',
    whatHappens: [
      'Monitor site health, updates, backups, and security hygiene',
      'Support content updates, new landing pages, or workflow refinements',
      'Review enquiry data and plan practical next-phase enhancements',
    ],
    clientOutput: 'Reliable ongoing technical partnership without unnecessary overhead.',
  },
];
