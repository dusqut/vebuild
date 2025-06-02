import { Metadata } from 'next';
import PrivacyPolicyClient from '@/app/privacy/PrivacyPolicyClient';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'Privacy Policy - VeBuild | Your Data Privacy & Security',
  description: 'Learn how VeBuild protects your personal information and respects your privacy. Read our comprehensive privacy policy and data protection practices.',
  keywords: 'privacy policy, data protection, personal information, GDPR compliance, data security',
  openGraph: {
    title: 'VeBuild Privacy Policy - Data Protection & Security',
    description: 'Comprehensive privacy policy outlining how VeBuild handles and protects your personal data.',
    type: 'website',
  },
};

export default function PrivacyPolicy() {
  return <PrivacyPolicyClient />;
}