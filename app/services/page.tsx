import { Metadata } from 'next';
import ServicesPageClient from '@/app/services/ServicesPageClient';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'Our Services - VeBuild | Web Development & Digital Solutions',
  description: 'Explore VeBuild\'s comprehensive web development services including custom websites, e-commerce solutions, mobile apps, and digital consulting.',
  keywords: 'web development services, custom websites, e-commerce, mobile apps, UI/UX design, digital solutions',
  openGraph: {
    title: 'VeBuild Services - Complete Digital Solutions',
    description: 'From custom web development to e-commerce platforms, discover how VeBuild can transform your digital presence.',
    type: 'website',
  },
};

export default function Services() {
  return <ServicesPageClient />;
}