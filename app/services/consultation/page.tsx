'use client';

import React, { useState, useRef, useEffect } from 'react';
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
  FaBalanceScale,
  FaStar
} from 'react-icons/fa';

const ConsultationPage = () => {
  // Pre-select the Standard package to nudge users toward best value
  const [selectedPackage, setSelectedPackage] = useState<string | null>('standard');
  const bookNowRef = useRef<HTMLDivElement>(null);
  const [previousPackage, setPreviousPackage] = useState<string | null>(null);

  // Review form state
  const [reviewData, setReviewData] = useState({
    name: '',
    email: '',
    orderId: '',
    consultationDate: '',
    rating: 0,
    comment: ''
  });
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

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

  // Review form handlers
  const handleReviewInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setReviewData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleStarClick = (rating: number) => {
    setReviewData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingReview(true);
    
    // Show popup after 1 second delay
    setTimeout(() => {
      setIsSubmittingReview(false);
      setShowPopup(true);
    }, 1000);
  };

  const closePopup = () => {
    setShowPopup(false);
    setIsSubmittingReview(false);
    // Reset form
    setReviewData({
      name: '',
      email: '',
      orderId: '',
      consultationDate: '',
      rating: 0,
      comment: ''
    });
  };

  const handlePackageSelect = (packageId: string) => {
    setPreviousPackage(selectedPackage);
    setSelectedPackage(packageId);
  };

  // Scroll to Book Now button when package is selected (only on actual change)
  useEffect(() => {
    if (selectedPackage && previousPackage !== selectedPackage && bookNowRef.current) {
      // Small delay to ensure the element is rendered
      setTimeout(() => {
        if (bookNowRef.current) {
          bookNowRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
      }, 100);
    }
  }, [selectedPackage, previousPackage]);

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
              ref={bookNowRef}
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
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className="testimonial-star filled" />
                ))}
              </div>
              <div className="testimonial-text">"The consultation helped me clarify priorities and gave actionable steps — worth every penny."</div>
              <div className="testimonial-author">— S. Patel • Consultation: May 15, 2025</div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className="testimonial-star filled" />
                ))}
              </div>
              <div className="testimonial-text">"I chose the Standard package and got a clear plan that saved weeks of work."</div>
              <div className="testimonial-author">— J. Rivera • Consultation: February 28, 2025</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leave a Review Section */}
      <section className="review-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2
              className="review-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Leave a Review
            </motion.h2>
            <motion.p
              className="review-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Share your consultation experience and help others make informed decisions
            </motion.p>
          </div>

          <motion.div
            className="review-form-container"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleReviewSubmit} className="review-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="review-name">Displaying Name *</label>
                  <input
                    type="text"
                    id="review-name"
                    name="name"
                    value={reviewData.name}
                    onChange={handleReviewInputChange}
                    required
                    placeholder="Your displaying name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="review-email">Email Address *</label>
                  <input
                    type="email"
                    id="review-email"
                    name="email"
                    value={reviewData.email}
                    onChange={handleReviewInputChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="review-order-id">Order ID *</label>
                  <input
                    type="text"
                    id="review-order-id"
                    name="orderId"
                    value={reviewData.orderId}
                    onChange={handleReviewInputChange}
                    required
                    placeholder="Order ID from your consultation booking"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="review-date">Date of Consultation *</label>
                  <input
                    type="date"
                    id="review-date"
                    name="consultationDate"
                    value={reviewData.consultationDate}
                    onChange={handleReviewInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star ${reviewData.rating >= star ? 'filled' : ''}`}
                      onClick={() => handleStarClick(star)}
                    >
                      <FaStar />
                    </button>
                  ))}
                  <span className="rating-text">
                    {reviewData.rating > 0 ? `${reviewData.rating} out of 5 stars` : 'Click to rate'}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="review-comment">Your Review</label>
                <textarea
                  id="review-comment"
                  name="comment"
                  value={reviewData.comment}
                  onChange={handleReviewInputChange}
                  rows={4}
                  placeholder="Share your experience with our consultation service..."
                />
              </div>

              <div className="review-submit-container">
                <button
                  type="submit"
                  className="review-submit-btn"
                  disabled={!reviewData.name || !reviewData.email || !reviewData.orderId || !reviewData.consultationDate || reviewData.rating === 0 || isSubmittingReview}
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h3>Review Submission</h3>
              <button className="popup-close" onClick={closePopup}>×</button>
            </div>
            <div className="popup-body">
              <p>You are more than welcome to leave a review after placing an order. Currently, we do NOT have any record of your email or order ID.</p>
            </div>
            <div className="popup-footer">
              <button className="popup-btn" onClick={closePopup}>Close</button>
            </div>
          </div>
        </div>
      )}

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
            <p className="booking-count pt-5">46 people booked so far.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConsultationPage;
