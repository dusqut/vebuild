import { Metadata } from 'next';
import AboutPageClient from '@/app/about/AboutPageClient';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'About Us - VeBuild | Professional Web Development Services',
  description: 'Learn about VeBuild\'s experienced team, our values, and why we\'re the trusted choice for modern web development solutions. 100+ successful projects delivered.',
  keywords: 'web development team, about vebuild, web design company, professional developers, custom websites',
  openGraph: {
    title: 'About VeBuild - Your Web Development Partner',
    description: 'Discover our story, meet our talented team, and learn why businesses choose VeBuild for their web development needs.',
    type: 'website',
  },
};

export default function About() {
  return <AboutPageClient />;
}
