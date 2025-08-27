import { Metadata } from 'next';
import ServicesPageClient from '@/app/fr/services/ServicesPageClient';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'Nos Services - VeBuild | Développement Web & Solutions Numériques',
  description: 'Découvrez les services complets de développement web de VeBuild incluant sites web personnalisés, solutions e-commerce, applications mobiles et conseil numérique.',
  keywords: 'services développement web, sites web personnalisés, e-commerce, applications mobiles, conception UI/UX, solutions numériques',
  openGraph: {
    title: 'Services VeBuild - Solutions Numériques Complètes',
    description: 'Du développement web personnalisé aux plateformes e-commerce, découvrez comment VeBuild peut transformer votre présence digitale.',
    type: 'website',
  },
};

export default function Services() {
  return <ServicesPageClient />;
}
