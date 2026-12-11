export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

const rawWhatsApp = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '96871826515'
).replace(/[^\d]/g, '');

export const siteConfig = {
  brand: {
    name: 'VeBuild',
    tagline: 'We Make Businesses Work Smarter.',
    supportingStatement:
      'Digital Solutions. Smarter Operations. Sustainable Growth.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vebuild.com',
    regionStatement: 'Serving businesses in Oman and beyond.',
    marketFocus: 'Oman, GCC, and international SMEs',
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'projects@vebuild.com',
    phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+968 7182 6515',
    phoneHref: `tel:+${rawWhatsApp}`,
    whatsappDigits: rawWhatsApp,
    defaultWhatsAppMessage:
      'Hello VeBuild, I would like to discuss a digital solution for my business.',
    workingHours: 'Sunday – Thursday, 9:00 AM – 6:00 PM (GST / Oman Time)',
    responseCommitment:
      'We typically respond to new business enquiries within one business day.',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/vebuild/',
    instagram: 'https://instagram.com/vebuild_com',
    facebook: 'https://www.facebook.com/vebuild',
  },
  navigation: {
    solutions: [
      {
        label: 'Digital Commerce',
        href: '/solutions/digital-commerce',
        description:
          'Business websites, online stores, digital catalogues, payments & WhatsApp ordering.',
      },
      {
        label: 'Business Automation & AI',
        href: '/solutions/business-automation',
        description:
          'Workflow automation, CRM setup, enquiry routing, AI support & reporting dashboards.',
      },
      {
        label: 'Digital Marketing & Content',
        href: '/solutions/digital-marketing',
        description:
          'SEO, Google Business Profile, social planning, product visuals & promotional reels.',
      },
      {
        label: 'Technology & IT',
        href: '/solutions/technology-it',
        description:
          'Custom web & mobile apps, Laravel & Next.js systems, cloud hosting & maintenance.',
      },
    ] as NavLinkItem[],
    industries: [
      {
        label: 'Retail & E-Commerce',
        href: '/industries/retail-ecommerce',
        description: 'Online storefronts, catalogues, inventory sync & WhatsApp sales.',
      },
      {
        label: 'Restaurants & Hospitality',
        href: '/industries/hospitality',
        description: 'Direct bookings, digital menus, ordering flows & local search visibility.',
      },
      {
        label: 'Professional Services',
        href: '/industries/professional-services',
        description: 'Credible web presence, structured enquiry capture & automated follow-ups.',
      },
      {
        label: 'Distribution & Wholesale',
        href: '/industries/distribution',
        description: 'B2B product catalogues, quote workflows, CRM pipelines & order portals.',
      },
      {
        label: 'Startups & SMEs',
        href: '/industries/startups-smes',
        description: 'Lean MVPs, digital foundations, process automation & reliable IT support.',
      },
    ] as NavLinkItem[],
  },
} as const;

/**
 * Generates an official WhatsApp click-to-chat URL with an optional prefilled message.
 * Returns null if no valid WhatsApp number is configured.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  const digits = siteConfig.contact.whatsappDigits;
  if (!digits || digits.length < 8) {
    return null;
  }
  const text = (message || siteConfig.contact.defaultWhatsAppMessage).trim();
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
