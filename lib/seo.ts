import type { Metadata } from 'next';
import { siteConfig } from './config/site';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedTime?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
  publishedTime,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.brand.url}${normalizedPath === '/' ? '' : normalizedPath}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: `${title} | ${siteConfig.brand.name}`,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      locale: 'en_US',
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.brand.name}`,
      description,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.brand.url}/#organization`,
    name: siteConfig.brand.name,
    url: siteConfig.brand.url,
    description:
      'Digital solutions agency helping SMEs in Oman and beyond attract customers, sell online, automate workflows, and manage technology reliably.',
    slogan: siteConfig.brand.tagline,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    areaServed: [
      { '@type': 'Country', name: 'Oman' },
      { '@type': 'Place', name: 'Gulf Cooperation Council (GCC)' },
    ],
    founder: {
      '@type': 'Person',
      name: 'Ravindu de Zoysa',
      jobTitle: 'Founder & Technical Lead',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phoneDisplay,
      email: siteConfig.contact.email,
      contactType: 'sales',
      availableLanguage: ['English'],
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
      siteConfig.social.facebook,
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.brand.url}/#website`,
    url: siteConfig.brand.url,
    name: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.brand.supportingStatement,
    publisher: {
      '@id': `${siteConfig.brand.url}/#organization`,
    },
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.brand.url}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function getFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
