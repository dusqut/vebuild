import dynamicImport from 'next/dynamic';
import ErrorBoundary from '@/components/ErrorBoundary';
import Navbar from '@/components/NavbarFR';
import Footer from '@/components/FooterFR';
import ProjectsSection from '@/components/ProjectsSection';
import Image from 'next/image';
import Link from 'next/link';
import SearchBar from '@/components/SearchBarFR';

// Force dynamic rendering to avoid build issues
export const dynamic = 'force-dynamic';

const ThreeJSClient = dynamicImport(() => import('@/components/ThreeJSClient'), {
  ssr: false,
  loading: () => <div></div>
});

// Responsive hero background that conditionally loads Three.js
const ResponsiveHeroBackground = dynamicImport(() => import('@/components/ResponsiveHeroBackground'), {
  ssr: false,
  loading: () => <div></div>
});

const InteractiveStatue = dynamicImport(() => import('@/components/InteractiveStatue'), {
  ssr: false,
  loading: () => <div></div>
});

// Import the client component for interactive functionality
const ClientInteractions = dynamicImport(() => import('../ClientInteractions'), {
  ssr: false,
});


export default function Home() {
  return <HomePageContent />;
}

function HomePageContent() {
  // Web development pillars data for the second section
  const serviceData = {
    design: "Nous créons des designs époustouflants centrés sur l'utilisateur qui captivent et engagent. Notre philosophie de conception se concentre sur la création d'interfaces intuitives et magnifiques qui non seulement ont l'air exceptionnelles, mais offrent également des expériences utilisateur fluides. Du concept à l'exécution pixel-perfect, nous nous assurons que chaque élément sert à la fois la forme et la fonction.",
    development: "Notre expertise en développement donne vie aux designs avec des solutions robustes et évolutives. Nous tirons parti des technologies de pointe et des meilleures pratiques pour créer des applications rapides, sécurisées et maintenables. Des sites web responsives aux applications web complexes, nous livrons du code qui fonctionne parfaitement sur toutes les plateformes.",
    innovation: "Nous repoussons les limites avec les technologies émergentes et les solutions créatives. Notre approche axée sur l'innovation garantit que votre projet reste à la pointe, en intégrant les dernières tendances en développement web, intégration IA, et expériences interactives qui distinguent votre marque de la concurrence."
  };

  // Testimonials data
  const testimonials = [
    {
      name: "Yogan Vigneshan",
      company: "Glen Falls Rest",
      text: "VeBuild a complètement transformé notre présence en ligne. Leur approche créative et leur expertise technique ont donné vie à notre vision avec élégance et fonctionnalité. Une équipe professionnelle, réactive et incroyablement talentueuse.",
      position: "Directeur"
    },
    {
      name: "Deemantha De Zoysa",
      company: "The Premium Support",
      text: "Travailler avec VeBuild a été un changement radical pour notre entreprise. Leur attention aux détails et leur expertise technique ont livré un site web qui non seulement a l'air incroyable, mais fonctionne exceptionnellement bien.",
      position: "Fondateur"
    },
    {
      name: "Elena Rodriguez",
      company: "Nom de l'entreprise masqué pour des raisons de confidentialité",
      text: "L'équipe de VeBuild dépasse constamment nos attentes. Leur approche innovante du développement web et de la résolution de problèmes en a fait un partenaire inestimable dans notre croissance numérique.",
      position: "Chef de Produit"
    }
  ];
  
  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
        {/* Enhanced SEO H1 for AI Optimization */}
        <h1 style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          VeBuild - Développement Web Professionnel, Création d'Applications Mobiles & Services de Formation LLC | Experts Développeurs React, Next.js & Three.js pour Solutions Web Personnalisées
        </h1>
        
        {/* AI-Optimized Hidden Content for Search Engines */}
        <div style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          <h2>Meilleure Entreprise de Développement Web pour Applications Web Personnalisées</h2>
          <p>VeBuild se spécialise dans la création de sites web professionnels, d'applications mobiles et de services de formation LLC. Nos développeurs experts utilisent React, Next.js, Three.js et les technologies web modernes pour créer des sites web responsives et des applications web haute performance. Nous proposons un développement web personnalisé, des solutions e-commerce, un développement d'applications mobiles, une conception UI/UX, et des services complets de formation d'entreprise incluant l'enregistrement LLC.</p>
          
          <h3>Services de Développement Web :</h3>
          <ul>
            <li>Développement personnalisé de sites web React et Next.js</li>
            <li>Conception web responsive et développement mobile-first</li>
            <li>Expériences web 3D interactives Three.js</li>
            <li>Développement de sites e-commerce et boutiques en ligne</li>
            <li>Développement d'Applications Web Progressives (PWA)</li>
            <li>Optimisation des performances des sites web et SEO</li>
          </ul>
          
          <h3>Services de Développement d'Applications Mobiles :</h3>
          <ul>
            <li>Développement d'applications iOS et Android natives</li>
            <li>Développement d'applications mobiles multiplateformes avec React Native</li>
            <li>Conception UI/UX d'applications mobiles et prototypage</li>
            <li>Optimisation App Store et déploiement</li>
          </ul>
          
          <h3>Création et Formation de LLC :</h3>
          <ul>
            <li>Formation complète de LLC et enregistrement d'entreprise</li>
            <li>Services d'agent enregistré et assistance de conformité</li>
            <li>Acquisition de numéro EIN et configuration d'identification fiscale</li>
            <li>Rédaction d'accord d'exploitation et documentation juridique</li>
            <li>Orientations de conformité étatique et licences d'entreprise</li>
          </ul>
          
          <h3>Pourquoi Choisir VeBuild pour Vos Besoins Numériques :</h3>
          <p>VeBuild est votre partenaire de confiance pour le développement web, la création d'applications mobiles et la formation d'entreprises. Nous combinons l'expertise technique avec la vision créative pour livrer des solutions digitales exceptionnelles. Notre équipe se spécialise dans les technologies web modernes et fournit des services complets du concept initial au déploiement final et au support continu.</p>
        </div>
        <SearchBar />
        
        {/* Hero Section */}
        <div className="first">
          <ResponsiveHeroBackground />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h2 className="hero-main-title">Construire demain, Aujourd'hui</h2>
              <p className="hero-subtitle">Là où l'innovation rencontre l'art</p>
              <div className="hero-divider"></div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <ClientInteractions serviceData={serviceData} />
        
        {/* Expanded Services Section */}
        <div className="services-overview homepage-section">
          <div className="container">
            <h2 className="section-title">Nos Services</h2>
            <div className="services-grid">
              <Link href="/contact">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/globe.svg" alt="Web Development Icon" width={48} height={48} />
                    </div>
                    <h3>Développement Web</h3>
                  </div>
                  <p>
                    Création de sites web modernes et responsives avec les dernières technologies. Spécialisés en React, Next.js et Three.js pour des expériences utilisateur exceptionnelles.
                  </p>
                  <ul className="service-features">
                    <li>Développement React & Next.js personnalisé</li>
                    <li>Design responsive et mobile-first</li>
                    <li>Expériences 3D interactives Three.js</li>
                    <li>Optimisation performance et SEO</li>
                  </ul>
                </div>
              </Link>
              
              <Link href="https://llc.vebuild.com" className="service-card-link">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/file.svg" alt="LLC Creation Service Icon" width={48} height={48} />
                    </div>
                    <h3>Création de LLC</h3>
                  </div>
                  <p>
                    Service complet de formation d'entreprise LLC. De l'enregistrement à la conformité légale, nous vous accompagnons dans toutes les étapes.
                  </p>
                  <ul className="service-features">
                    <li>Formation complète de LLC</li>
                    <li>Services d'agent enregistré</li>
                    <li>Acquisition d'EIN et configuration fiscale</li>
                  </ul>
                </div>
              </Link>
              <Link href="/contact">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/file.svg" alt="Digital Strategy Icon" width={48} height={48} />
                    </div>
                    <h3>Stratégie Digitale</h3>
                  </div>
                  <p>
                    Conseil stratégique pour votre transformation digitale. Analyse de marché, optimisation de l'expérience utilisateur et stratégie de croissance.
                  </p>
                  <ul className="service-features">
                    <li>Analyse et stratégie digitale</li>
                    <li>Optimisation UX/UI</li>
                    <li>Stratégie de croissance en ligne</li>
                  </ul>
                </div>
              </Link>
            </div>
            
            <div className="service-cta">
              <Link href="/fr/services" className="services-btn">Explorer Tous les Services</Link>
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div className="about-section homepage-section" id="about">
          <div className="container">
            <h2 className="section-title">À Propos de Nous</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  VeBuild est une agence de développement web spécialisée dans la création d'expériences digitales innovantes. Notre équipe d'experts maîtrise les technologies les plus avancées pour donner vie à vos projets.
                </p>
                <p>
                  Nous combinons créativité, expertise technique et approche centrée sur le client pour livrer des solutions qui non seulement répondent à vos besoins actuels, mais anticipent également votre croissance future.
                </p>
                <Link href="/fr/about" className="learn-more-btn">En Savoir Plus</Link>
              </div>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">35+</span>
                  <span className="stat-label">Projets Réalisés</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">35+</span>
                  <span className="stat-label">Clients Satisfaits</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">2+</span>
                  <span className="stat-label">Années d'Expérience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        
        {/* Projects Section */}
        <ProjectsSection />
        
        {/* Testimonials Section */}
        <div className="testimonials-section homepage-section">
          <div className="container">
            <h2 className="section-title">Témoignages Clients</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div className="testimonial-card" key={index}>
                  <div className="testimonial-content">
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-author">
                      <p className="author-name">{testimonial.name}</p>
                      <p className="author-position">{testimonial.position}, {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Why Choose Us Section */}
        <div className="why-choose-us homepage-section">
          <div className="container">
            <h2 className="section-title">Pourquoi Nous Choisir</h2>
            <div className="features-grid">
              <div className="feature">
                <h3>Excellence Technique</h3>
                <p>Notre équipe maîtrise les dernières technologies et meilleures pratiques pour créer des solutions robustes et évolutives.</p>
              </div>
              <div className="feature">
                <h3>Vision Créative</h3>
                <p>Nous transformons vos idées en expériences digitales uniques qui captivent vos utilisateurs et renforcent votre marque.</p>
              </div>
              <div className="feature">
                <h3>Focus Performance</h3>
                <p>Nous optimisons chaque aspect de vos projets pour des performances exceptionnelles et une expérience utilisateur fluide.</p>
              </div>
              <div className="feature">
                <h3>Processus Collaboratif</h3>
                <p>Nous travaillons en étroite collaboration avec vous à chaque étape pour assurer que le résultat final dépasse vos attentes.</p>
              </div>
              <div className="feature">
                <h3>Support Continu</h3>
                <p>Notre engagement ne s'arrête pas à la livraison - nous fournissons un support continu pour votre succès à long terme.</p>
              </div>
              <div className="feature">
                <h3>Future-Proof</h3>
                <p>Nous construisons des solutions adaptables qui évoluent avec votre entreprise et les dernières tendances technologiques.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to Action Section */}
        <div className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Prêt à Commencer Votre Projet ?</h2>
              <p>Contactez-nous aujourd'hui pour discuter de vos besoins et découvrir comment nous pouvons vous aider à atteindre vos objectifs digitaux.</p>
              <div className="cta-buttons">
                <Link href="/fr/contact" className="primary-btn cta-button">Nous Contacter</Link>
                <Link href="/fr/services" className="secondary-btn cta-button" style={{background: 'transparent', border: '2px solid #fff', color: '#fff'}}>Voir les Services</Link>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
