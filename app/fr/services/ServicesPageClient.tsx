'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '../../../components/NavbarFR';
import Footer from '../../../components/Footer';
import {
  FaCode,
  FaShoppingCart,
  FaMobile,
  FaPaintBrush,
  FaSearch,
  FaCloud,
  FaRocket,
  FaChartLine,
  FaShieldAlt,
  FaCog,
  FaCheckCircle,
  FaArrowRight,
  FaPlaneDeparture
} from 'react-icons/fa';

interface Service {
  id: number;
  icon: JSX.Element;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  pricing: string;
  timeline: string;
  isExternal?: boolean;
  externalUrl?: string;
}

const ServicesPageClient = () => {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [buttonText, setButtonText] = useState('Dites-nous ce dont vous avez besoin');
  // Refs to track timers and current activeService to avoid stale closures
  const inactivityTimerRef = useRef<number | null>(null);
  const redirectTimerRef = useRef<number | null>(null);
  const activeServiceRef = useRef<number | null>(null);

  // Helper to clear both timers
  const clearTimers = () => {
    if (inactivityTimerRef.current != null) {
      window.clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
    if (redirectTimerRef.current != null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  };

  // Centralized close handler for the modal that also clears timers
  const closeModal = () => {
  // mark modal closed immediately (synchronous) so any running timers see latest state
  activeServiceRef.current = null;
  clearTimers();
  setActiveService(null);
  };

  // Cancel any pending transfer and reset button text (keeps modal open)
  const cancelTransfer = () => {
    clearTimers();
    setButtonText('Dites-nous ce dont vous avez besoin');
    // ensure activeServiceRef remains the same (modal still open)
    activeServiceRef.current = activeService;
  };

  const services: Service[] = [
    {
      id: 1,
      icon: <FaCode className="text-3xl text-blue-500" />,
      title: "Développement Web Personnalisé",
      description: "Solutions web sur mesure développées avec des technologies modernes pour répondre à vos besoins spécifiques.",
      features: [
        "Applications JavaScript & React/NextJS",
        "Implémentation de design responsive",
        "Développement personnalisé PHP & Laravel",
        "Intégration & développement d'API",
        "Conception & optimisation de base de données",
        "Optimisation des performances"
      ],
      technologies: ["React", "Next.js", "Laravel", "PHP", "JavaScript", "MySQL"],
      pricing: "500€",
      timeline: "1-8 semaines"
    },
    {
      id: 2,
      icon: <FaShoppingCart className="text-3xl text-green-500" />,
      title: "Solutions E-commerce",
      description: "Développement complet de boutiques en ligne avec traitement sécurisé des paiements et gestion des stocks.",
      features: [
        "Plateformes e-commerce personnalisées",
        "Intégration de passerelles de paiement",
        "Systèmes de gestion des stocks",
        "Optimisation du panier d'achat",
        "Suivi & gestion des commandes",
        "Place de marché multi-vendeurs"
      ],
      technologies: ["NextJS", "Shopify", "Laravel", "Stripe", "PayPal", "PostgreSQL"],
      pricing: "6 500€",
      timeline: "6-10 semaines"
    },
    {
      id: 3,
      icon: <FaMobile className="text-3xl text-purple-500" />,
      title: "Développement d'Applications Mobiles",
      description: "Applications mobiles natives et multiplateformes pour appareils iOS et Android.",
      features: [
        "Développement multiplateforme",
        "Applications natives iOS & Android",
        "Applications Web Progressives (PWA)",
        "Conception UI/UX mobile",
        "Optimisation App Store",
        "Notifications push"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "PWA"],
      pricing: "6 000€",
      timeline: "8-12 semaines"
    },
    {
      id: 4,
      icon: <FaPaintBrush className="text-3xl text-pink-500" />,
      title: "Conception UI/UX",
      description: "Solutions de conception centrées sur l'utilisateur qui créent des expériences digitales engageantes et intuitives.",
      features: [
        "Recherche sur l'expérience utilisateur",
        "Maquettage & prototypage",
        "Design visuel & branding",
        "Tests d'utilisabilité",
        "Création de système de design",
        "Design responsive"
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
      pricing: "1 000€",
      timeline: "3-6 semaines"
    },
    {
      id: 5,
      icon: <FaSearch className="text-3xl text-orange-500" />,
      title: "SEO & Marketing Numérique",
      description: "Stratégies de marketing numérique complètes pour augmenter votre visibilité en ligne et votre portée.",
      features: [
        "Optimisation pour les moteurs de recherche",
        "Stratégie de marketing de contenu",
        "Gestion des réseaux sociaux",
        "Publicité au paiement par clic",
        "Analyses & rapports",
        "Optimisation des conversions"
      ],
      technologies: ["Google Analytics", "SEMrush", "Google Ads", "Facebook Ads"],
      pricing: "800€/mois",
      timeline: "Service continu"
    },
    {
      id: 6,
      icon: <FaCloud className="text-3xl text-cyan-500" />,
      title: "Cloud & DevOps",
      description: "Infrastructure cloud évolutive et solutions de déploiement pour applications modernes.",
      features: [
        "Configuration d'infrastructure cloud",
        "Implémentation de pipeline CI/CD",
        "Gestion de serveurs",
        "Optimisation de base de données",
        "Configuration de sécurité",
        "Surveillance & maintenance"
      ],
      technologies: ["AWS", "Google Cloud", "Docker", "Jenkins", "Git"],
      pricing: "1 200€",
      timeline: "2-4 semaines"
    },
    {
      id: 7,
      icon: <FaCog className="text-3xl text-indigo-500" />,
      title: "Services de Création de LLC",
      description: "Services complets de formation d'entreprise pour vous aider à établir votre LLC rapidement et légalement.",
      features: [
        "Formation et enregistrement de LLC",
        "Services d'agent enregistré",
        "Acquisition de numéro EIN",
        "Rédaction d'accord d'exploitation",
        "Assistance de conformité étatique",
        "Conseils pour licences d'entreprise"
      ],
      technologies: ["Documentation Juridique", "Dépôt État", "Formulaires IRS", "Conformité"],
      pricing: "124€",
      timeline: "1-2 semaines",
      isExternal: true,
      externalUrl: "https://llc.vebuild.com"
    },
    {
      id: 8,
      icon: <FaSearch className="text-3xl text-blue-600" />,
      title: "Optimisation de Profil LinkedIn",
      description: "Consultation d'expert pour transformer votre profil LinkedIn en aimant à emplois qui attire les recruteurs.",
      features: [
        "Audit complet du profil LinkedIn",
        "Réécriture optimisée du résumé",
        "Stratégie de mots-clés ciblés",
        "Optimisation de l'expérience professionnelle",
        "Amélioration de la visibilité réseau",
        "Conseils de croissance professionnelle"
      ],
      technologies: ["LinkedIn", "SEO LinkedIn", "Réseautage", "Stratégie Carrière"],
      pricing: "150€",
      timeline: "3-5 jours"
    }
  ];

  // Handle service selection and modal opening
  const handleServiceClick = (serviceId: number) => {
    setActiveService(serviceId);
    activeServiceRef.current = serviceId;
    setButtonText('Dites-nous ce dont vous avez besoin');

    // Set inactivity timer (30 seconds)
    inactivityTimerRef.current = window.setTimeout(() => {
      setButtonText('Redirection dans 10 secondes...');
      // Set redirect timer (10 seconds)
      redirectTimerRef.current = window.setTimeout(() => {
        if (activeServiceRef.current === serviceId) {
          window.location.href = '/contact';
        }
      }, 10000);
    }, 30000);
  };

  // Handle contact button click
  const handleContactClick = () => {
    clearTimers();
    window.location.href = '/contact';
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  return (
    <div className="services-page">
      <Navbar />

      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <h1>Nos Services</h1>
            <p>Découvrez notre gamme complète de solutions digitales conçues pour propulser votre entreprise vers l'avenir.</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="service-card"
                onClick={() => handleServiceClick(service.id)}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-details">
                  <span className="pricing">À partir de {service.pricing}</span>
                  <span className="timeline">{service.timeline}</span>
                </div>
                <button className="learn-more-btn">
                  En savoir plus <FaArrowRight />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {activeService && (
        <div className="service-modal-overlay" onClick={closeModal}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={closeModal}>×</button>

            {(() => {
              const service = services.find(s => s.id === activeService);
              if (!service) return null;

              return (
                <>
                  <div className="modal-header">
                    <div className="modal-icon">
                      {service.icon}
                    </div>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                  </div>

                  <div className="modal-content">
                    <div className="modal-section">
                      <h3>Fonctionnalités Incluses</h3>
                      <ul>
                        {service.features.map((feature, index) => (
                          <li key={index}>
                            <FaCheckCircle className="check-icon" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="modal-section">
                      <h3>Technologies</h3>
                      <div className="tech-tags">
                        {service.technologies.map((tech, index) => (
                          <span key={index} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>

                    <div className="modal-section">
                      <h3>Détails du Projet</h3>
                      <div className="project-details">
                        <div className="detail-item">
                          <span className="detail-label">Prix de départ:</span>
                          <span className="detail-value">{service.pricing}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Délai estimé:</span>
                          <span className="detail-value">{service.timeline}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-actions">
                    <button className="cancel-btn" onClick={cancelTransfer}>
                      Annuler
                    </button>
                    <button
                      className="contact-btn"
                      onClick={service.isExternal ? () => window.open(service.externalUrl, '_blank') : handleContactClick}
                    >
                      {service.isExternal ? 'Visiter le site' : buttonText}
                    </button>
                  </div>
                </>
              );
            })()}
          </motion.div>
        </div>
      )}

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <h2>Prêt à Commencer Votre Projet ?</h2>
            <p>Contactez-nous aujourd'hui pour discuter de vos besoins spécifiques et obtenir un devis personnalisé.</p>
            <div className="cta-buttons">
              <Link href="/fr/contact" className="primary-btn">Nous Contacter</Link>
              <Link href="/fr" className="secondary-btn">Retour à l'accueil</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPageClient;
