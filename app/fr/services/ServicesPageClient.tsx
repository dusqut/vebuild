'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import NavbarFR from '../../../components/NavbarFR';
import Footer from '../../../components/FooterFR';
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
  icon: React.ReactElement;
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
  const [videoBuffered, setVideoBuffered] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  // Refs to track timers and current activeService to avoid stale closures
  const inactivityTimerRef = useRef<number | null>(null);
  const redirectTimerRef = useRef<number | null>(null);
  const activeServiceRef = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
      pricing: "$500",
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
      pricing: "$6,500",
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
      pricing: "$6,000",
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
      pricing: "$1,000",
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
      pricing: "$800/mois",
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
      pricing: "$1,200",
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
      pricing: "$124",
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
        "Audit complet du profil & révision",
        "Stratégie d'optimisation du titre",
        "Amélioration de la section À propos",
        "Optimisation des mots-clés pour la recherche",
        "Développement de stratégie de contenu",
        "Plan d'action étape par étape"
      ],
      technologies: ["Stratégie LinkedIn", "Optimisation SEO", "Branding Personnel", "Planification de Contenu"],
      pricing: "$29",
      timeline: "1 jour",
      isExternal: true,
      externalUrl: "/fr/services/linkedin-optimization"
    },
    {
      id: 9,
      icon: <FaPlaneDeparture className="text-3xl text-indigo-500" />,
      title: "Planification de Voyage",
      description: "Services complets de planification de voyage pour vous aider à organiser votre voyage parfait.",
      features: [
        "Recherche et sélection de destination",
        "Planification et optimisation d'itinéraire",
        "Assistance à la réservation d'hébergement",
        "Organisation des transports",
        "Planification d'activités et d'expériences",
        "Assistance aux documents de voyage"
      ],
      technologies: ["Planification de Voyage", "Gestion de Destination", "Optimisation d'Itinéraire", "Systèmes de Réservation"],
      pricing: "Gratuit",
      timeline: "Instantanément",
      isExternal: true,
      externalUrl: "https://example.com"
    },
    {
      id: 10,
      icon: <FaPlaneDeparture className="text-3xl text-red-500" />,
      title: "Traitement de Visa de Visite",
      description: "Services simplifiés de traitement de visa, actuellement disponibles pour l'Inde uniquement.",
      features: [
        "Consultation sur les exigences de visa",
        "Assistance au formulaire de demande",
        "Vérification et soumission de documents",
        "Planification de rendez-vous",
        "Suivi du statut et mises à jour",
        "Actuellement pour l'Inde uniquement"
      ],
      technologies: ["Portails Visa", "Réglementations Gouvernementales", "Gestion de Documents"],
      pricing: "À partir de $40",
      timeline: "2 semaines"
    },
    {
      id: 11,
      icon: <FaCog className="text-3xl text-gray-500" />,
      title: "Travail Numérique Général",
      description: "Services numériques flexibles à taux horaire standard pour toute tâche personnalisée.",
      features: [
        "Scripting personnalisé et automatisation",
        "Analyse et traitement de données",
        "Maintenance et mises à jour de sites web",
        "Support technique",
        "Gestion de contenu",
        "Consultation et dépannage",
        "Ou Toute Autre Chose"
      ],
      technologies: ["Divers", "Selon les exigences de la tâche"],
      pricing: "À partir de $15/heure",
      timeline: "1 jour"
    }
  ];

  // Map display titles to the form values used on the contact page select
  const mapServiceTitleToValue = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('web')) return 'web-development';
    if (t.includes('e-commerce') || t.includes('ecommerce')) return 'e-commerce';
    if (t.includes('mobile')) return 'mobile-app';
    if (t.includes('ui/ux') || t.includes('ui ux') || t.includes('design')) return 'ui-ux-design';
    if (t.includes('seo')) return 'seo-optimization';
    if (t.includes('llc')) return 'LLC';
    if (t.includes('visit visa') || t.includes('visa')) return 'visit-visa';
    if (t.includes('digital work') || t.includes('general digital')) return 'digital-work';
    if (t.includes('consult')) return 'consulting';
    if (t.includes('travel')) return 'other';
    return 'other';
  };

  const processSteps = [
    {
      step: "01",
      title: "Découverte & Planification",
      description: "Nous analysons vos exigences, recherchons votre marché, et créons une feuille de route détaillée du projet.",
      duration: "1-2 semaines"
    },
    {
      step: "02",
      title: "Design & Prototypage",
      description: "Notre équipe de design crée des wireframes, des maquettes, et des prototypes interactifs pour votre approbation.",
      duration: "2-3 semaines"
    },
    {
      step: "03",
      title: "Développement & Intégration",
      description: "Nous développons votre solution en utilisant les meilleures pratiques et les technologies les plus récentes.",
      duration: "4-8 semaines"
    },
    {
      step: "04",
      title: "Tests & Déploiement",
      description: "Tests rigoureux, optimisation des performances, et déploiement en production avec surveillance continue.",
      duration: "1-2 semaines"
    },
    {
      step: "05",
      title: "Maintenance & Support",
      description: "Support continu, mises à jour de sécurité, et optimisation basée sur les retours utilisateurs.",
      duration: "Service continu"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaRocket className="text-3xl text-blue-500" />,
      title: "Livraison Rapide",
      description: "Délais d'exécution rapides sans compromettre la qualité"
    },
    {
      icon: <FaChartLine className="text-3xl text-blue-500" />,
      title: "Résultats Prouvés",
      description: "Historique de projets réussis et de clients satisfaits"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-blue-500" />,
      title: "Solutions Sécurisées",
      description: "Sécurité de niveau entreprise dans toutes nos implémentations"
    },
    {
      icon: <FaCog className="text-3xl text-blue-500" />,
      title: "Support Continu",
      description: "Services complets de maintenance et de support"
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
          window.location.href = '/fr/contact';
        }
      }, 10000);
    }, 30000);
  };

  // Handle contact button click
  const handleContactClick = () => {
    clearTimers();
    window.location.href = '/fr/contact';
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  // Video buffering and playback logic
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlayThrough = () => {
      setVideoBuffered(true);
      // Video is fully buffered and ready to play
    };

    const handlePlay = () => {
      setVideoPlaying(true);
    };

    const handleLoadStart = () => {
      setVideoBuffered(false);
      setVideoPlaying(false);
    };

    video.addEventListener('canplaythrough', handleCanPlayThrough);
    video.addEventListener('play', handlePlay);
    video.addEventListener('loadstart', handleLoadStart);

    return () => {
      video.removeEventListener('canplaythrough', handleCanPlayThrough);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('loadstart', handleLoadStart);
    };
  }, []);

  return (
    <div className="services-page">
      <NavbarFR />

      
      {/* Services Grid */}
      <section className="what-we-offer-section">
        <div className="container mx-auto px-6 ">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="what-we-offer-title py-6">Ce Que Nous Offrons</h2>
              <div className="what-we-offer-subtitle-wrapper">
                <p className="what-we-offer-subtitle">
                  Du concept au déploiement, nous fournissons des solutions digitales complètes
                  qui transforment votre entreprise et élèvent votre présence en ligne
                </p>
              </div>
            </motion.div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              // Create reliable anchor ID
              const anchorMap: Record<number, string> = {
                1: 'custom-web-development',
                2: 'e-commerce-solutions',
                3: 'mobile-app-development',
                4: 'uiux-design',
                5: 'seo--digital-marketing',
                6: 'cloud--devops',
                7: 'llc-creation-services',
                8: 'linkedin-profile-optimization',
              };
              const anchorId = anchorMap[service.id] || `service-${service.id}`;

              return (
                <motion.div
                  id={anchorId}
                  key={service.id}
                  className="service-card"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  onClick={() => setActiveService(index)}
                >
                <div className="service-card-inner">
                  <div className="service-icon-wrapper">
                    <div className="service-icon-bg-small">
                      {service.icon}
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                  </div>

                  <div className="service-content">
                    <p className="service-description">{service.description}</p>

                    <div className="service-features">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="service-feature-item">
                          <FaCheckCircle className="feature-check-icon" />
                          <span className="feature-text">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="service-card-footer">
                    <div className="service-pricing-info">
                      <div className="pricing-row">
                        <span className="pricing-label">À partir de</span>
                        <span className="pricing-value">{service.pricing}</span>
                      </div>
                      <div className="pricing-row">
                        <span className="pricing-label">Délai</span>
                        <span className="timeline-value">{service.timeline}</span>
                      </div>
                    </div>

                    <button
                      className="service-cta-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (service.isExternal && service.externalUrl) {
                          window.open(service.externalUrl, '_blank');
                        } else {
                          setActiveService(index);
                        }
                      }}
                    >
                      <span>En savoir plus</span>
                      <FaArrowRight className="cta-arrow" />
                    </button>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Details Modal */}
      {activeService !== null && !services[activeService].isExternal && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={closeModal}
        >
          <motion.div 
            className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-2 sm:p-3 md:p-4">
              <div className="flex justify-between items-start mb-2 md:mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">{services[activeService].icon}</div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white break-words">
                    {services[activeService].title}
                  </h3>
                </div>
                <button 
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <p className="text-base sm:text-lg text-gray-300 mb-2 sm:mb-3 px-2 sm:px-0">{services[activeService].description}</p>
              
              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                <div className="px-2 sm:px-0">
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 md:mb-3">Fonctionnalités Incluses</h4>
                  <div className="space-y-2 md:space-y-3">
                    {services[activeService].features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FaCheckCircle className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="px-2 sm:px-0">
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 md:mb-3">Technologies Utilisées</h4>
                  <div className="flex flex-wrap gap-2 mb-2 md:mb-4">
                    {services[activeService].technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="bg-gray-800 text-blue-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="bg-gray-800 p-3 sm:p-4 rounded-lg">
                    <div className="flex justify-start items-center mb-1 md:mb-2">
                      <span className="font-semibold text-gray-300 mr-2 sm:mr-3 text-sm sm:text-base">À partir de :</span>
                      <span className="text-base sm:text-xl font-semibold text-blue-400">
                        {services[activeService].pricing}
                      </span>
                    </div>
                    <div className="flex justify-start items-center">
                      <span className="font-semibold text-gray-300 mr-2 sm:mr-3 text-sm sm:text-base">Délai :</span>
                      <span className="text-base sm:text-lg font-semibold text-blue-400">
                        {services[activeService].timeline}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid #374151' }} className="mx-2 sm:mx-0">
                {/* keyframes for hue rotation - only affects the gradient colors */}
                <style>{`@keyframes hueRotate { from { filter: hue-rotate(0deg); } to { filter: hue-rotate(360deg); } } .hue-anim { animation: hueRotate 20s linear infinite; }`}</style>
                <div className="relative w-full rounded-lg p-[2px] overflow-hidden">
                  {/* gradient outline where only colors rotate (hue), not the shape */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 hue-anim" style={{ opacity: 0.95 }} />
                  {/* dark inner button */}
                  <Link
                    href={`/fr/contact?service=${encodeURIComponent(mapServiceTitleToValue(services[activeService].title))}`}
                    className="relative z-10 block w-full bg-gray-800 text-white py-2 px-4 sm:px-5 rounded-lg text-center text-sm sm:text-base border border-gray-700 hover:opacity-95 transition-all duration-200"
                  >
                    {buttonText}
                  </Link>
                </div>
                {/* show a secondary 'No, Wait' button when transfer is pending */}
                {buttonText.toLowerCase().includes('transferring') && (
                  <div className="mt-2 text-center">
                    <button
                      type="button"
                      onClick={cancelTransfer}
                      className="text-sm bg-transparent border border-gray-600 text-gray-300 px-3 py-1 rounded-md hover:bg-gray-800 transition-colors"
                    >
                      Non, Attendez
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Process Section */}
      <section className="py-10 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/30 pointer-events-none"></div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Notre Processus</h2>
            <div className="flex justify-center">
              <p className="text-xl text-gray-300 text-center max-w-2xl">
                Une méthodologie éprouvée qui garantit la livraison réussie des projets
              </p>
            </div>
            <div className="h-3"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-left"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Mobile: Number and title on same line */}
                <div className="flex md:flex-col items-center justify-start md:justify-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center text-lg font-bold border border-gray-500 flex-shrink-0 text-white relative">
                    {step.step}
                    {/* Desktop connection line */}
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gray-600"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold md:mt-3">{step.title}</h3>
                </div>
                
                <p className="text-gray-300 mb-3 text-left">{step.description}</p>
                <span className="text-blue-400 font-semibold">{step.duration}</span>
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


      {/* Why Choose Us */}
      <section className="py-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-100 mb-4">Pourquoi Choisir VeBuild ?</h2>
            <div className="flex justify-center">
              <p className="text-xl text-gray-300 text-center max-w-2xl">
                Nous livrons des résultats exceptionnels grâce à l'expertise, au dévouement et à l'innovation
              </p>
            </div>
            <div className="h-2"></div>
          </div>

          <div className="why-choose-grid">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="why-choose-card text-center p-6 bg-gray-900/80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="icon-wrapper mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* Call to Action Section */}
        <div className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Discutons de vos idées et créons quelque chose d'amazing ensemble</h2>
              <div className="cta-buttons">
                <Link href="/fr/contact" className="primary-btn cta-button">Envoyez-nous un message</Link>
              </div>
            </div>
          </div>
        </div>

      {/* Video Description */}
      <section className="py-1 md:py-10 bg-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="video-wrapper mb-2 md:mb-6">
              <div className="relative w-full max-w-2xl mx-auto">
                <div className="aspect-video rounded-lg overflow-hidden shadow-2xl bg-gray-900">
                  {/* Show poster image until video is fully buffered */}
                  {!videoBuffered && (
                    <div className="absolute inset-0 z-10">
                      <img
                        src="/frv.webp"
                        alt="VeBuild Services Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error('Thumbnail image failed to load');
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      {/* Loading indicator positioned at bottom */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-black bg-opacity-80 text-white px-4 py-2 rounded-lg text-lg font-medium shadow-lg">
                          Chargement de la vidéo...
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <video
                    ref={videoRef}
                    controls
                    preload="auto"
                    className="w-full h-full object-cover"
                    title="Présentation des services VeBuild"
                    muted={false}
                  >
                    <source
                      src="https://d19pzmxw58b0g7.cloudfront.net/vfr.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPageClient;
