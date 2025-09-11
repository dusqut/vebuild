'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/NavbarFR';
import Footer from '@/components/FooterFR';

export default function AboutPageClient() {
  const [selectedTeamMember, setSelectedTeamMember] = useState<number | null>(null);

  const teamMembers = [
    {
      name: "Ravindu Dushmantha",
      role: "Développeur Full-Stack Principal et Directeur Commercial",
      bio: "Spécialisé en React, Node.js et architecture cloud. Plus de 4 ans d'expérience dans la création d'applications web évolutives.",
      image: "/team/ravindu.webp",
      skills: ["React", "Node.js", "AWS", "TypeScript","Relations Clients"]
    },
    {
      name: "Chanaka Karunarathne",
      role: "Chef de Projet",
      bio: "Assure la livraison fluide des projets et la communication avec les clients. Certifié Agile avec expérience dans la gestion de projets web complexes.",
      image: "/team/chanaka.webp",
      skills: ["Agile", "Gestion de Projet", "Stratégie"]
    },
    {
      name: "Waruna Priyadarshana",
      role: "Directeur du Développement Commercial",
      bio: "Expérimenté dans la croissance des affaires et la création de partenariats stratégiques. Compétent en analyse de marché et stratégies E-commerce Amazon.",
      image: "/team/waruna.webp",
      skills: ["Développement Commercial", "Partenariats Stratégiques", "Analyse de Marché", "E-commerce Amazon"]
    },
    {
      name: "Thilini Galagamage",
      role: "Directrice UI/UX",
      bio: "Visionnaire créative avec expertise en design centré sur l'utilisateur et interfaces web modernes. Designer primée avec plus de 4 ans d'expérience.",
      image: "/team/thilini.webp",
      skills: ["Figma", "Sketch", "Prototypage", "Recherche Utilisateur"]
    },
    {
      name: "Nuwan Chathuranga",
      role: "Ingénieur Front-End et Applications Mobiles",
      bio: "Spécialiste frontend axé sur la création d'interfaces utilisateur réactives et interactives. Expert en frameworks JavaScript modernes et design mobile-first.",
      image: "/team/nuwan.webp",
      skills: ["React", "React Native", "CSS/SCSS", "Design Responsive", "Flutter"]
    },

  ];

  const digitalSolutions = [
    {
      icon: "🌐",
      title: "Développement Web Sur Mesure",
      description: "Sites web et applications web personnalisés construits avec des frameworks modernes et les meilleures pratiques."
    },
    {
      icon: "🤖",
      title: "Intégration IA",
      description: "Solutions intelligentes qui tirent parti de l'IA pour améliorer l'expérience utilisateur et l'automatisation."
    },
    {
      icon: "🛒",
      title: "Solutions E-commerce",
      description: "Boutiques en ligne complètes avec traitement sécurisé des paiements et gestion des stocks."
    },
    {
      icon: "⚡",
      title: "Optimisation des Performances",
      description: "Optimisation de la vitesse et amélioration SEO pour améliorer l'expérience utilisateur et le classement dans les recherches."
    },
    {
      icon: "🔧",
      title: "Maintenance et Support",
      description: "Support technique continu, mises à jour et maintenance pour maintenir votre site web opérationnel."
    },
    {
      icon: "☁️",
      title: "Intégration Cloud",
      description: "Solutions cloud modernes pour l'évolutivité, la sécurité et des performances optimales dans le monde entier."
    }
  ];

  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="hero-content"
          >

            <p className="hero-subtitle">
              Transformer les idées en expériences digitales exceptionnelles depuis 2023
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="about-hero-stats"
          >
            <div className="stat">
              <div className="stat-number">35+</div>
              <div className="stat-label">Projets Réalisés</div>
            </div>
            <div className="stat">
              <div className="stat-number">2+</div>
              <div className="stat-label">Années d'Expérience</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Satisfaction Client</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="section-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="story-content"
            >
              <h2 className="section-title">Notre Histoire</h2>
              <p className="story-text">
                Fondée en 2023, VeBuild est née d'une simple conviction : chaque entreprise mérite
                une présence digitale puissante qui génère des résultats réels. Ce qui a commencé comme une petite équipe
                de développeurs passionnés est devenu une agence de développement web full-service
                de confiance pour les entreprises du monde entier.
              </p>
              <p className="story-text">
                Nous avons livré avec succès plus de 10 projets, allant de simples sites web d'entreprises
                à des plateformes e-commerce complexes et des applications web personnalisées. Notre engagement
                envers la qualité, l'innovation et le succès client a fait de nous un partenaire privilégié
                pour les entreprises cherchant à établir ou améliorer leur présence en ligne.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="story-image"
            >              <div className="story-image">
                <img
                  src="/services.webp"
                  alt="Nos services"
                  style={styles.fullWidthImage}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="our-values">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Nos Valeurs</h2>
            <p className="section-subtitle">
              Les principes qui guident tout ce que nous faisons
            </p>
          </motion.div>

          <div className="values-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="value-card"
            >
              <div className="value-icon">💡</div>
              <h3 className="value-title">Innovation</h3>
              <p className="value-description">
                Nous restons à la pointe des tendances technologiques pour livrer des solutions de pointe
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="value-card"
            >
              <div className="value-icon">🎯</div>
              <h3 className="value-title">Qualité</h3>
              <p className="value-description">
                Chaque projet reçoit notre attention méticuleuse aux détails et notre assurance qualité
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="value-card"
            >
              <div className="value-icon">🤝</div>
              <h3 className="value-title">Partenariat</h3>
              <p className="value-description">
                Nous travaillons comme une extension de votre équipe, engagés dans votre succès
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="value-card"
            >
              <div className="value-icon">⚡</div>
              <h3 className="value-title">Excellence</h3>
              <p className="value-description">
                Nous visons l'excellence dans tous les aspects de notre travail et de nos relations clients
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Pourquoi Choisir VeBuild ?</h2>
            <p className="section-subtitle">
              Découvrez ce qui nous distingue dans l'industrie du développement web
            </p>
          </motion.div>

          <div className="features-grid">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Palmarès Prouvé</h3>
              <p className="feature-description">
                Plus de 35+ projets réussis avec un taux de satisfaction client de 100%
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Livraison Rapide</h3>
              <p className="feature-description">
                Processus de développement efficace avec achèvement typique du projet en 2-6 semaines
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">💻</div>
              <h3 className="feature-title">Technologie Moderne</h3>
              <p className="feature-description">
                Frameworks et outils les plus récents assurant des solutions évolutives et futuristes
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Sécurité d'Abord</h3>
              <p className="feature-description">
                Mesures de sécurité intégrées et meilleures pratiques pour protéger votre entreprise
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Design Mobile-First</h3>
              <p className="feature-description">
                Designs responsives qui fonctionnent parfaitement sur tous les appareils et tailles d'écran
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">Optimisé SEO</h3>
              <p className="feature-description">
                Construit avec les meilleures pratiques SEO pour aider votre entreprise à se classer plus haut dans les recherches
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital Solutions Section */}
      <section className="digital-solutions">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Nos Solutions Digitales</h2>
            <p className="section-subtitle">
              Services complets pour répondre à tous vos besoins en développement web
            </p>
          </motion.div>

          <div className="solutions-grid">
            {digitalSolutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="solution-card"
              >
                <div className="solution-icon">{solution.icon}</div>
                <h3 className="solution-title">{solution.title}</h3>
                <p className="solution-description">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Our Team Section */}
      <section className="our-team" id="team">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Notre Équipe</h2>
            <p className="section-subtitle">
              Rencontrez les professionnels talentueux derrière le succès de VeBuild
            </p>
          </motion.div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="team-card"
                onClick={() => setSelectedTeamMember(selectedTeamMember === index ? null : index)}
              >                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image-photo"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <div className="team-image-placeholder hidden">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  {selectedTeamMember === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="team-details"
                    >
                      <p className="team-bio">{member.bio}</p>
                      <div className="team-skills">
                        {member.skills.map((skill, skillIndex) => (
                          <span key={skillIndex} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>        </div>
      </section>
      {/* Our Process Section */}
      <section className="our-process" id="process">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Notre Processus</h2>
            <p className="section-subtitle">
              Une méthodologie éprouvée qui assure la livraison réussie des projets
            </p>
          </motion.div>

          <div className="process-timeline">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="process-step"
            >
              <div className="process-number">01</div>
              <div className="process-content">
                <h3 className="process-title">Découverte&nbsp;et Planification</h3>
                <p className="process-description">
                  Nous commençons par comprendre vos objectifs commerciaux, votre public cible et les exigences du projet
                  grâce à des consultations détaillées et des recherches.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="process-step reverse"
            >
              <div className="process-number">02</div>
              <div className="process-content">
                <h3 className="process-title">Design&nbsp;et Prototypage</h3>
                <p className="process-description">
                  Notre équipe de design crée des wireframes, des maquettes et des prototypes interactifs pour visualiser
                  votre projet avant le début du développement.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="process-step"
            >
              <div className="process-number">03</div>
              <div className="process-content">
                <h3 className="process-title">Développement et&nbsp;Test</h3>
                <p className="process-description">
                  Nous construisons votre solution en utilisant les dernières technologies, avec des tests continus et
                  l'assurance qualité tout au long du cycle de développement.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="process-step reverse"
            >
              <div className="process-number">04</div>
              <div className="process-content">
                <h3 className="process-title">Lancement et&nbsp;Support</h3>
                <p className="process-description">
                  Après des tests approfondis et votre approbation, nous lançons votre projet et fournissons un support
                  et une maintenance continus pour assurer des performances optimales.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer Service Section */}
      <section className="customer-service-excellence">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Excellence du Service Client</h2>
            <p className="section-subtitle">
              Un support exceptionnel qui dépasse les attentes et construit des partenariats durables
            </p>
          </motion.div>

          {/* Service Promise Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="service-promise-banner"
          >
            <div className="promise-content">
              <h3>Notre Promesse de Service</h3>
              <p>
                Chez VeBuild, un service client exceptionnel n'est pas seulement une promesse—c'est notre engagement.
                Nous croyons que de grands projets sont construits sur de grandes relations, et nous nous engageons
                à fournir un support qui dépasse vos attentes.
              </p>
            </div>
          </motion.div>

          {/* Service Features Grid */}
          <div className="service-excellence-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="service-card"
            >
              <div className="service-card-icon">🕐</div>
              <h4 className="service-card-title">Support 24/7</h4>
              <p className="service-card-description">
                Assistance 24h/24 pour les problèmes critiques. Notre équipe est toujours prête à vous aider quand vous en avez besoin.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">24/7</span>
                <span className="card-stat-label">Disponibilité</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="service-card"
            >
              <div className="service-card-icon">⚡</div>
              <h4 className="service-card-title">Réponse Rapide</h4>
              <p className="service-card-description">
                Temps de réponse ultra-rapides assurent que votre entreprise ne manque jamais le coche. Nous priorisons les affaires urgentes.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">&lt; 2h</span>
                <span className="card-stat-label">Temps de Réponse</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="service-card"
            >
              <div className="service-card-icon">👥</div>
              <h4 className="service-card-title">Équipe Dédiée</h4>
              <p className="service-card-description">
                Votre chef de projet assigné fournit un service personnalisé et devient votre partenaire de confiance.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">100%</span>
                <span className="card-stat-label">Satisfaction</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="service-card"
            >
              <div className="service-card-icon">🎯</div>
              <h4 className="service-card-title">Assurance Qualité</h4>
              <p className="service-card-description">
                Tests rigoureux et vérifications qualité assurent que chaque projet répond à nos normes élevées et à vos attentes.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">100%</span>
                <span className="card-stat-label">Taux de Qualité</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="about-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <h2 className="cta-title">Prêt à Construire Quelque Chose d'Incroyable ?</h2>
            <p className="cta-subtitle">
              Discutons de votre projet et créons une solution digitale qui génère des résultats pour votre entreprise.
            </p>
            <div className="cta-buttons">
              <motion.a
                href="/fr/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Commencer Votre Projet
              </motion.a>
              <motion.a
                href="/fr/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Obtenir un Devis Gratuit
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Styling for the services image
const styles = {
  fullWidthImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as 'cover',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  }
};
