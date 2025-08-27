import { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

// Metadata pour le SEO
export const metadata: Metadata = {
  title: 'À Propos - VeBuild | Services Professionnels de Développement Web',
  description: 'Découvrez l\'équipe expérimentée de VeBuild, nos valeurs, et pourquoi nous sommes le choix de confiance pour des solutions de développement web modernes. Plus de 10 projets réussis livrés.',
  keywords: 'équipe développement web, à propos vebuild, entreprise conception web, développeurs professionnels, sites web sur mesure',
  openGraph: {
    title: 'À Propos de VeBuild - Votre Partenaire en Développement Web',
    description: 'Découvrez notre histoire, rencontrez notre équipe talentueuse, et apprenez pourquoi les entreprises choisissent VeBuild pour leurs besoins en développement web.',
    type: 'website',
  },
};

export default function About() {
  return <AboutPageClient />;
}
