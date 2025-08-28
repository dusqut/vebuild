'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import {
  FaRocket,
  FaClock,
  FaVideo,
  FaLightbulb,
  FaHandshake,
  FaCheckCircle,
  FaArrowRight,
  FaBrain,
  FaHeart,
  FaUsers,
  FaBalanceScale
} from 'react-icons/fa';

const ConsultationPage = () => {
  // Pre-select the Standard package to nudge users toward best value
  const [selectedPackage, setSelectedPackage] = useState<string | null>('standard');

  const packages = [
    {
      id: 'economy',
      name: 'Economy',
      price: '$30',
      duration: '30 minutes',
      description: 'Quick online conversation to discuss your basic needs',
      features: [
        '30 minutes online conversation',
        'Active listening to your story',
        'Basic verbal recommendations',
        'Email summary of discussion',
        'One follow-up question'
      ],
      icon: <FaVideo className="text-2xl text-blue-500" />,
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '$50/hr',
      duration: '1 hour',
      description: 'Comprehensive consultation with detailed solutions',
      features: [
        '1 hour active listening session',
        'Detailed problem analysis',
        'Strategic recommendations',
        'Action plan development',
        'Implementation guidance',
        'Email follow-up within 24 hours'
      ],
      icon: <FaLightbulb className="text-2xl text-yellow-500" />,
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$80',
      duration: '1 hour + 30 mins revision',
      description: 'Complete consultation package with follow-up support',
      features: [
        '1 hour in-depth consultation',
        'Active listening and solution design',
        'Detailed implementation plan',
        '1 revision session (up to 30 mins within 30 days)',
        'Priority email support',
        'Resource recommendations'
      ],
      icon: <FaRocket className="text-2xl text-purple-500" />,
      popular: false
    }
  ];

  const additionalServices = [
    {
      icon: <FaBrain className="text-3xl text-indigo-500" />,
      title: "Psychological Consultation",
      description: "Professional guidance for mental health, stress management, and personal development challenges.",
      features: [
        "Mental health support",
        "Stress and anxiety management",
        "Personal development coaching",
        "Relationship advice",
        "Crisis intervention guidance"
      ]
    },
    {
      icon: <FaHeart className="text-3xl text-pink-500" />,
      title: "Life Coaching",
      description: "Transformational coaching to help you achieve your personal and professional goals.",
      features: [
        "Goal setting and achievement",
        "Career transition support",
        "Life balance optimization",
        "Motivation and accountability",
        "Personal growth strategies"
      ]
    },
    {
      icon: <FaUsers className="text-3xl text-green-500" />,
      title: "Relationship Counseling",
      description: "Guidance for improving interpersonal relationships and communication skills.",
      features: [
        "Communication improvement",
        "Conflict resolution strategies",
        "Relationship dynamics analysis",
        "Trust building techniques",
        "Emotional intelligence development"
      ]
    },
    {
      icon: <FaBalanceScale className="text-3xl text-orange-500" />,
      title: "Business Strategy Consultation",
      description: "Strategic advice for business growth, decision-making, and organizational development.",
      features: [
        "Business planning and strategy",
        "Market analysis and insights",
        "Decision-making frameworks",
        "Risk assessment and mitigation",
        "Growth opportunity identification"
      ]
    }
  ];

  const handlePackageSelect = (packageId: string) => {
    setSelectedPackage(packageId);
  };

  // Helpers to build payment link with amount (in dollars) and description
  const formatAmount = (pkgId?: string | null) => {
    const pkg = packages.find(p => p.id === pkgId);
    if (!pkg) return '';
    const m = pkg.price.match(/[0-9]+(?:\.[0-9]+)?/);
    return m ? m[0] : '';
  };

  const getPaymentHref = (pkgId?: string | null) => {
    const amt = formatAmount(pkgId || selectedPackage);
    const name = packages.find(p => p.id === (pkgId || selectedPackage))?.name || 'Consultation';
    const desc = encodeURIComponent(`Consultation - ${name}`);
    return `/payment?amount=${amt}&description=${desc}`;
  };

  return (
    <div className="consultation-page">
      <Navbar />

      {/* Hero Section */}
      <section className="consultation-hero">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="consultation-hero-title">
              Consultation <span className="text-blue-400">Service</span>
            </h1>
            <p className="consultation-hero-subtitle">
              Active listening to your story with personalized verbal solutions
              tailored to your unique needs and challenges.
            </p>
          </motion.div>
        </div>
      </section>
      {/* Process Section (moved up so users see flow before packages) */}
      <section className="consultation-process">
        <div className="container mx-auto px-6">
          <div className="text-center mb-6">
            <h2 className="process-title">How It Works</h2>
            <p className="process-subtitle">A straightforward, three-step process so you know exactly what to expect</p>
          </div>

          <div className="process-steps horizontal-steps">
              <motion.div
                className="process-step"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                
                <div>
                  <div className="step-number">01</div>
                  <h3 className="step-title-top">Book Your Session</h3>
                  <p>Select your package and schedule a convenient time — quick, secure booking.</p>
                </div>
              </motion.div>

              <motion.div
                className="process-step"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <div>
                    <div className="step-number">02</div>
                  <h3 className="step-title-top">Share Your Story</h3>
                  <p>Tell us about your goals and challenges — we'll actively listen and take notes.</p>
                </div>
              </motion.div>

              <motion.div
                className="process-step"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div>
                  <div className="step-number">03</div>
                  <h3 className="step-title-top">Receive Solutions</h3>
                  <p>Get clear, actionable recommendations and follow-up support when needed.</p>
                </div>
              </motion.div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              className="packages-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Choose Your Consultation Package
            </motion.h2>
            <motion.p
              className="packages-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Select the package that best fits your needs and budget
            </motion.p>
          </div>

          {/* Quick comparison to help users choose */}
          <div className="packages-comparison mb-8">
            <div className="comparison-row header">
              <div className="cell"></div>
              <div className="cell">Economy</div>
              <div className="cell">Standard</div>
              <div className="cell">Premium</div>
            </div>
            <div className="comparison-row">
              <div className="cell label">Price</div>
              <div className="cell">$30</div>
              <div className="cell">$50/hr</div>
              <div className="cell">$80</div>
            </div>
            <div className="comparison-row">
              <div className="cell label">Duration</div>
              <div className="cell">30 mins</div>
              <div className="cell">1 hour</div>
              <div className="cell">1 hour + revision</div>
            </div>
            <div className="comparison-row">
              <div className="cell label">Revision</div>
              <div className="cell">—</div>
              <div className="cell">Email follow-up</div>
              <div className="cell">1 × 30 mins within 30 days</div>
            </div>
            <div className="comparison-row">
              <div className="cell label">Best for</div>
              <div className="cell">Quick questions</div>
              <div className="cell">Most users — recommended</div>
              <div className="cell">Deep problems & follow-up</div>
            </div>
          </div>

          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className={`package-card ${pkg.popular ? 'popular' : ''} ${selectedPackage === pkg.id ? 'selected' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                onClick={() => handlePackageSelect(pkg.id)}
              >
                {pkg.popular && (
                  <div className="popular-badge">Most Popular</div>
                )}

                <div className="package-header">
                  <div className="package-icon">
                    {pkg.icon}
                  </div>
                  <h3 className="package-name">{pkg.name}</h3>
                  <div className="package-price">
                    <span className="price-amount">{pkg.price}</span>
                    <span className="price-duration">({pkg.duration})</span>
                  </div>
                </div>

                <p className="package-description">{pkg.description}</p>

                <ul className="package-features">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <FaCheckCircle className="feature-check" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="package-select-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePackageSelect(pkg.id);
                  }}
                >
                  {selectedPackage === pkg.id ? 'Selected' : 'Select Package'}
                </button>
              </motion.div>
            ))}
          </div>

          {selectedPackage && (
            <motion.div
              className="selected-package-cta"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="cta-content">
                <h3>Ready to book your consultation?</h3>
                <p>You've selected the <strong>{packages.find(p => p.id === selectedPackage)?.name}</strong> package</p>
                <Link
                  href={getPaymentHref(selectedPackage)}
                  className="book-now-btn"
                >
                  Book Now
                  <FaArrowRight className="btn-arrow" />
                </Link>
              </div>
            </motion.div>
          )}

          {/* Testimonials to build trust and encourage upgrade */}
          <div className="testimonials">
            <div className="testimonial-card">
              <div className="testimonial-text">“The consultation helped me clarify priorities and gave actionable steps — worth every penny.”</div>
              <div className="testimonial-author">— S. Patel, Founder</div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">“I chose the Standard package and got a clear plan that saved weeks of work.”</div>
              <div className="testimonial-author">— J. Rivera, Product Manager</div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="additional-services-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2
              className="additional-services-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Specialized Consultation Areas
            </motion.h2>
            <motion.p
              className="additional-services-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              We also offer specialized consultation in various areas of personal and professional development
            </motion.p>
          </div>

          <div className="additional-services-grid">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                className="additional-service-card"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-icon-wrapper">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-features-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="service-feature">
                      <FaCheckCircle className="feature-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="service-cta-link"
                >
                  Learn More
                  <FaArrowRight className="link-arrow" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

  {/* CTA Section */}
      <section className="consultation-cta">
        <div className="container mx-auto px-6">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Book your consultation session today and let's work together on your challenges</p>
            <div className="cta-buttons">
              <Link href={getPaymentHref(selectedPackage || 'standard')} className="primary-cta-btn">
                Book Consultation
              </Link>
              <Link href="/services" className="secondary-cta-btn">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConsultationPage;
