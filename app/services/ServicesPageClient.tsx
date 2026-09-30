'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [buttonText, setButtonText] = useState('Tell Us What You Need');
  // Refs to track timers and current activeService to avoid stale closures
    const [videoBuffered, setVideoBuffered] = useState(false);
    const [videoPlaying, setVideoPlaying] = useState(false);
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
    setButtonText('Tell Us What You Need');
    // ensure activeServiceRef remains the same (modal still open)
    activeServiceRef.current = activeService;
  };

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
      externalUrl: "https://example.com"
    },
    {
      id: 10,
      icon: <FaPlaneDeparture className="text-3xl text-red-500" />,
      title: "Visit Visa Processing",
      description: "Streamlined visa processing services, currently available for India only.",
      features: [
        "Consultation on visa requirements",
        "Application form assistance",
        "Document verification and submission",
        "Appointment scheduling",
        "Status tracking and updates",
        "Currently for India only"
      ],
      technologies: ["Visa Portals", "Government Regulations", "Document Management"],
      pricing: "From $40",
      timeline: "2 weeks"
    },
    {
      id: 11,
      icon: <FaCog className="text-3xl text-gray-500" />,
      title: "General Digital Work",
      description: "Flexible digital services at a standard hourly rate for any custom tasks.",
      features: [
        "Custom scripting and automation",
        "Data analysis and processing",
        "Website maintenance and updates",
        "Technical support",
        "Content management",
        "Consultation and troubleshooting",
        "Or Anything Else"
      ],
      technologies: ["Various", "As per task requirements"],
      pricing: "From $15/hr",
      timeline: "1 day"
    },
    {
      id: 12,
      icon: <FaRocket className="text-3xl text-emerald-500" />,
      title: "Consultation Service",
      description: "Active listening to your story and providing verbal solutions tailored to your unique needs.",
      features: [
        "Active listening to your challenges",
        "Verbal solution recommendations",
        "Strategic advice and guidance",
        "Problem-solving discussions",
        "Personalized action plans",
        "Follow-up support"
      ],
      technologies: ["Communication", "Strategy", "Problem Solving", "Active Listening"],
      pricing: "From $30",
      timeline: "30 mins - 1 hour",
      isExternal: true,
      externalUrl: "/services/consultation"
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
    if (t.includes('consult')) return 'consultation';
    if (t.includes('travel')) return 'other';
    return 'other';
  };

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
      icon: <FaChartLine className="text-3xl text-blue-500" />,
      title: "Proven Results",
      description: "Track record of successful projects and satisfied clients"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-blue-500" />,
      title: "Secure Solutions",
      description: "Enterprise-grade security in all our implementations"
    },
    {
      icon: <FaCog className="text-3xl text-blue-500" />,
      title: "Ongoing Support",
      description: "Comprehensive maintenance and support services"
    }
  ];

  // Keep a ref of the current active service so timeouts can check latest value
  useEffect(() => {
    activeServiceRef.current = activeService;
    // If modal was closed, reset button text and clear timers
    if (activeService === null) {
      setButtonText('Tell Us What You Need');
      clearTimers();
    }
  }, [activeService]);

  // Start inactivity -> transfer timers when modal opens
  useEffect(() => {
    if (activeService !== null) {
      // Ensure any previous timers are cleared first
      clearTimers();

      inactivityTimerRef.current = window.setTimeout(() => {
        setButtonText('Transferring to Contact page in 2s');

        redirectTimerRef.current = window.setTimeout(() => {
          const currentRedirectId = redirectTimerRef.current;
          // Only redirect if modal still open and this timer wasn't cleared/replaced
          if (activeServiceRef.current !== null && redirectTimerRef.current === currentRedirectId) {
            // close modal (clears timers) then redirect
            const svc = services[activeServiceRef.current!];
            const svcParam = mapServiceTitleToValue(svc.title);
            closeModal();
            window.location.href = `/contact?service=${encodeURIComponent(svcParam)}`;
          }
        }, 2000);
      }, 5000);

      return () => {
        clearTimers();
      };
    }
  }, [activeService]);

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
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 md:mb-3">Features Included</h4>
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
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 md:mb-3">Technologies Used</h4>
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
                      <span className="font-semibold text-gray-300 mr-2 sm:mr-3 text-sm sm:text-base">Starting From :</span>
                      <span className="text-base sm:text-xl font-semibold text-blue-400">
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
              
              <div style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid #374151' }} className="mx-2 sm:mx-0">
                {/* keyframes for hue rotation - only affects the gradient colors */}
                <style>{`@keyframes hueRotate { from { filter: hue-rotate(0deg); } to { filter: hue-rotate(360deg); } } .hue-anim { animation: hueRotate 20s linear infinite; }`}</style>
                <div className="relative w-full rounded-lg p-[2px] overflow-hidden">
                  {/* gradient outline where only colors rotate (hue), not the shape */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 hue-anim" style={{ opacity: 0.95 }} />
                  {/* dark inner button */}
                  <Link
                    href={`/contact?service=${encodeURIComponent(mapServiceTitleToValue(services[activeService].title))}`}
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
                      No, Wait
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
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <div className="flex justify-center">
              <p className="text-xl text-gray-300 text-center max-w-2xl">
                A proven methodology that ensures successful project delivery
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


      {/* Call to Action Section */}
        <div className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Let's discuss your ideas and create something amazing together</h2>
              <div className="cta-buttons">
                <Link href="/contact" className="primary-btn cta-button">Send us a message</Link>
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
                        src="/ssb.webp"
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
                          Loading video...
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
                      src="https://d3byfzaoi38p5a.cloudfront.net/vebuild-services.mp4"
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

      <style jsx>{`
        /* Mobile-specific video spacing optimizations */
        @media (max-width: 768px) {
          .video-wrapper {
            margin-bottom: 0.5rem !important;
          }

          .video-wrapper + p {
            margin-top: 0.75rem !important;
            margin-bottom: 1rem !important;
          }

          /* Reduce container padding on mobile */
          .video-section-container {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }

        /* Further reduce spacing on very small screens */
        @media (max-width: 480px) {
          .video-wrapper {
            margin-bottom: 0.25rem !important;
          }

          .video-wrapper + p {
            font-size: 0.95rem !important;
            margin-top: 0.5rem !important;
            margin-bottom: 0.75rem !important;
          }
        }
      `}</style>

      <Footer />
    </div>
  );
};

export default ServicesPageClient;
