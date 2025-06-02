import { Metadata } from 'next';
import TermsOfServiceClient from '@/app/terms/TermsOfServiceClient';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'Terms of Service - VeBuild | Legal Terms & Conditions',
  description: 'Read VeBuild\'s terms of service and conditions for using our web development services. Important legal information for clients and website users.',
  keywords: 'terms of service, legal terms, conditions, web development contract, service agreement',
  openGraph: {
    title: 'VeBuild Terms of Service - Legal Terms & Conditions',
    description: 'Comprehensive terms of service outlining the legal framework for using VeBuild\'s services.',
    type: 'website',
  },
};

export default function TermsOfService() {
  return <TermsOfServiceClient />;
}