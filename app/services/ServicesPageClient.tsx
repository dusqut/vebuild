'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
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

  const services: Service[] = [
    {
      id: 1,
      icon: <FaCode className="text-3xl text-blue-500" />,
      title: "Custom Web Development",
      description: "Tailored web solutions built with modern technologies to meet your specific business needs.",
      features: [
        "JavaScript & React/NextJS applications",
        "Responsive design implementation",
        "Custom PHP & Laravel development",
        "API integration & development",
        "Database design & optimization",
        "Performance optimization"
      ],
      technologies: ["React", "Next.js", "Laravel", "PHP", "JavaScript", "MySQL"],
      pricing: "$500",
      timeline: "1-8 weeks"
    },
    {
      id: 2,
      icon: <FaShoppingCart className="text-3xl text-green-500" />,
      title: "E-commerce Solutions",
      description: "Complete online store development with secure payment processing and inventory management.",
      features: [
        "Custom e-commerce platforms",
        "Payment gateway integration",
        "Inventory management systems",
        "Shopping cart optimization",
        "Order tracking & management",
        "Multi-vendor marketplace"
      ],
      technologies: ["NextJS", "Shopify", "Laravel", "Stripe", "PayPal", "PostgreSQL"],
      pricing: "$6,500",
      timeline: "6-10 weeks"
    },
    {
      id: 3,
      icon: <FaMobile className="text-3xl text-purple-500" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android devices.",
      features: [
        "Cross-platform development",
        "Native iOS & Android apps",
        "Progressive Web Apps (PWA)",
        "Mobile UI/UX design",
        "App store optimization",
        "Push notifications"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "PWA"],
      pricing: "$6,000",
      timeline: "8-12 weeks"
    },
    {
      id: 4,
      icon: <FaPaintBrush className="text-3xl text-pink-500" />,
      title: "UI/UX Design",
      description: "User-centered design solutions that create engaging and intuitive digital experiences.",
      features: [
        "User experience research",
        "Wireframing & prototyping",
        "Visual design & branding",
        "Usability testing",
        "Design system creation",
        "Responsive design"
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
      pricing: "$1,000",
      timeline: "3-6 weeks"
    },
    {
      id: 5,
      icon: <FaSearch className="text-3xl text-orange-500" />,
      title: "SEO & Digital Marketing",
      description: "Comprehensive digital marketing strategies to increase your online visibility and reach.",
      features: [
        "Search engine optimization",
        "Content marketing strategy",
        "Social media management",
        "Pay-per-click advertising",
        "Analytics & reporting",
        "Conversion optimization"
      ],
      technologies: ["Google Analytics", "SEMrush", "Google Ads", "Facebook Ads"],
      pricing: "$800/month",
      timeline: "Ongoing service"
    },
    {
      id: 6,
      icon: <FaCloud className="text-3xl text-cyan-500" />,
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure and deployment solutions for modern applications.",
      features: [
        "Cloud infrastructure setup",
        "CI/CD pipeline implementation",
        "Server management",
        "Database optimization",
        "Security configuration",
        "Monitoring & maintenance"
      ],
      technologies: ["AWS", "Google Cloud", "Docker", "Jenkins", "Git"],
      pricing: "$1,200",
      timeline: "2-4 weeks"
    },
    {
      id: 7,
      icon: <FaCog className="text-3xl text-indigo-500" />,
      title: "LLC Creation Services",
      description: "Complete business formation services to help you establish your LLC quickly and legally.",
      features: [
        "LLC formation and registration",
        "Registered agent services",
        "EIN number acquisition",
        "Operating agreement drafting",
        "State compliance assistance",
        "Business license guidance"
      ],
      technologies: ["Legal Documentation", "State Filing", "IRS Forms", "Compliance"],
      pricing: "$124",
      timeline: "1-2 weeks",
      isExternal: true,
      externalUrl: "https://llc.vebuild.com"
    },
    {
      id: 8,
      icon: <FaSearch className="text-3xl text-blue-600" />,
      title: "LinkedIn Profile Optimization",
      description: "Expert consultation to transform your LinkedIn profile into a job magnet that attracts recruiters.",
      features: [
        "Complete profile audit & review",
        "Headline optimization strategy",
        "About section enhancement",
        "Keyword optimization for search",
        "Content strategy development",
        "Step-by-step action plan"
      ],
      technologies: ["LinkedIn Strategy", "SEO Optimization", "Personal Branding", "Content Planning"],
      pricing: "$29",
      timeline: "1 day",
      isExternal: true,
      externalUrl: "/services/linkedin-optimization"
    },
    {
      id: 9,
      icon: <FaPlaneDeparture className="text-3xl text-indigo-500" />,
      title: "Travel Planning",
      description: "Comprehensive travel planning services to help you organize your perfect trip.",
      features: [
        "Destination research and selection",
        "Itinerary planning and optimization",
        "Accommodation booking assistance",
        "Transportation arrangement",
        "Activity and experience planning",
        "Travel documentation assistance"
      ],
      technologies: ["Travel Planning", "Destination Management", "Itinerary Optimization", "Booking Systems"],
      pricing: "Free",
      timeline: "Instantly",
      isExternal: true,
      externalUrl: "https://jetsera.com"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We analyze your requirements, research your market, and create a detailed project roadmap.",
      duration: "1-2 weeks"
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Our design team creates wireframes, mockups, and interactive prototypes for your approval.",
      duration: "2-3 weeks"
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Our developers build your solution using best practices with rigorous testing throughout.",
      duration: "4-8 weeks"
    },
    {
      step: "04",
      title: "Launch & Support",
      description: "We deploy your solution and provide ongoing support, maintenance, and optimization.",
      duration: "Ongoing"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaRocket className="text-3xl text-blue-500" />,
      title: "Fast Delivery",
      description: "Quick turnaround times without compromising quality"
    },
    {
      icon: <FaChartLine className="text-3xl text-green-500" />,
      title: "Proven Results",
      description: "Track record of successful projects and satisfied clients"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-red-500" />,
      title: "Secure Solutions",
      description: "Enterprise-grade security in all our implementations"
    },
    {
      icon: <FaCog className="text-3xl text-purple-500" />,
      title: "Ongoing Support",
      description: "Comprehensive maintenance and support services"
    }
  ];

  return (
    <div className="services-page">
      <Navbar />
      
      {/* Hero Section */}      
      <section className="services-hero">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div 
              className="text-left md:max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="services-hero-title">
                What <span className="transform-letter-container">
                  <span className="letter-w">W</span>
                  <span className="letter-v">V</span>
                </span>e Build
              </h1>
              <p className="services-hero-subtitle">
                From concept to deployment, we deliver comprehensive digital solutions 
                that drive growth and transform your business presence online.
              </p>
            </motion.div>
              <motion.div
              className="w-full md:w-1/3 flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >              
            <img 
                src="/cat.webp" 
                alt="Cat" 
                className="rounded-lg shadow-2xl object-cover w-1/2 md:w-full max-w-md h-auto opacity-60" 
              />
            </motion.div>
          </div>
          
          <motion.div 
            className="services-stats-container"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="services-stat-card">
              <div className="stat-number">35+</div>
              <div className="stat-label">services-stat-card</div>
              <div className="stat-description">Successfully delivered</div>
            </div>
            <div className="services-stat-card">
              <div className="stat-number">35+</div>
              <div className="stat-label">Happy Clients</div>
              <div className="stat-description">Satisfied worldwide</div>
            </div>
            <div className="services-stat-card">
              <div className="stat-number">2+</div>
              <div className="stat-label">Years Experience</div>
              <div className="stat-description">In the industry</div>
            </div>
            <div className="services-stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
              <div className="stat-description">Always here to help</div>
            </div>
          </motion.div>
        </div>
      </section>
        {/* Services Grid */}
      <section className="what-we-offer-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="what-we-offer-title">What We Offer</h2>
              <div className="what-we-offer-subtitle-wrapper">
                <p className="what-we-offer-subtitle">
                  From concept to deployment, we provide comprehensive digital solutions 
                  that transform your business and elevate your online presence
                </p>
              </div>
            </motion.div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              // Create anchor ID based on service title
              const anchorId = service.title.toLowerCase()
                .replace(/&/g, '')
                .replace(/\s+/g, '-')
                .replace(/[^\w-]/g, '');
              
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
                        <span className="pricing-label">Starting from</span>
                        <span className="pricing-value">{service.pricing}</span>
                      </div>
                      <div className="pricing-row">
                        <span className="pricing-label">Timeline</span>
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
                      <span>Learn More</span>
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
          onClick={() => setActiveService(null)}
        >
          <motion.div 
            className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 md:p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">{services[activeService].icon}</div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white break-words">
                    {services[activeService].title}
                  </h3>
                </div>
                <button 
                  onClick={() => setActiveService(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 px-2 sm:px-0">{services[activeService].description}</p>
              
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div className="px-2 sm:px-0">
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-4">Features Included</h4>
                  <div className="space-y-3">
                    {services[activeService].features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FaCheckCircle className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="px-2 sm:px-0">
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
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
                    <div className="flex justify-start items-center mb-2">
                      <span className="font-semibold text-gray-300 mr-2 sm:mr-3 text-sm sm:text-base">Investment :</span>
                      <span className="text-lg sm:text-xl font-bold text-blue-400">
                        {services[activeService].pricing}
                      </span>
                    </div>
                    <div className="flex justify-start items-center">
                      <span className="font-semibold text-gray-300 mr-2 sm:mr-3 text-sm sm:text-base">Timeline :</span>
                      <span className="text-base sm:text-lg font-semibold text-blue-400">
                        {services[activeService].timeline}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #374151' }} className="mx-2 sm:mx-0">
                <Link 
                  href="/contact"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 sm:px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-center block text-sm sm:text-base"
                >
                  Tell Us What You Need
                </Link>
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
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <div className="flex justify-center">
              <p className="text-xl text-gray-300 text-center max-w-2xl">
                A proven methodology that ensures successful project delivery
              </p>
            </div>
            <div className="h-5"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="relative mb-3 flex justify-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-900 rounded-lg flex items-center justify-center text-lg font-bold border border-gray-500">
                    {step.step}
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gray-600"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-300 mb-3">{step.description}</p>
                <span className="text-blue-400 font-semibold">{step.duration}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-100 mb-4">Why Choose VeBuild?</h2>
            <div className="flex justify-center">
              <p className="text-xl text-gray-300 text-center max-w-2xl">
                We deliver exceptional results through expertise, dedication, and innovation
              </p>
            </div>
            <div className="h-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-900/80 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-4 flex justify-center">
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
      <section className="relative py-20 bg-gradient-to-r from-blue-900 to-gray-900 text-white overflow-hidden">
        {/* Fade overlays for left and right sides */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/30 pointer-events-none"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h2 
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl max-w-2xl text-center text-gray-200">
              Let's discuss your ideas and create something amazing together
            </p>
          </motion.div>
          <div style={{ height: '1rem' }}></div>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              href="/contact"
              className="get-free-quote-button group relative bg-gradient-to-r from-blue-400 to-purple-600 text-white rounded-2xl font-bold text-xl sm:text-2xl hover:from-purple-500 hover:to-blue-800 transition-all duration-500 inline-flex items-center justify-center shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform hover:-translate-y-2 border-2 border-white/20 hover:border-white/40"
              style={{ padding: "0.5em 1.5em" }}
            >
              <span className="relative z-10 text-white">Get Free Quote</span>
              <FaArrowRight className="ml-4 text-white group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ServicesPageClient;
