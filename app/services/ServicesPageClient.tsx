'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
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
  FaArrowRight
} from 'react-icons/fa';

const ServicesPageClient = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      icon: <FaCode className="text-4xl text-blue-500" />,
      title: "Custom Web Development",
      description: "Tailored web solutions built with modern technologies to meet your specific business needs.",
      features: [
        "Custom PHP & Laravel development",
        "JavaScript & React applications",
        "Responsive design implementation",
        "API integration & development",
        "Database design & optimization",
        "Performance optimization"
      ],
      technologies: ["React", "Next.js", "Laravel", "PHP", "JavaScript", "MySQL"],
      pricing: "Starting from $2,500",
      timeline: "4-8 weeks"
    },
    {
      id: 2,
      icon: <FaShoppingCart className="text-4xl text-green-500" />,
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
      technologies: ["WooCommerce", "Shopify", "Laravel", "Stripe", "PayPal"],
      pricing: "Starting from $3,500",
      timeline: "6-10 weeks"
    },
    {
      id: 3,
      icon: <FaMobile className="text-4xl text-purple-500" />,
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
      pricing: "Starting from $5,000",
      timeline: "8-12 weeks"
    },
    {
      id: 4,
      icon: <FaPaintBrush className="text-4xl text-pink-500" />,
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
      pricing: "Starting from $1,500",
      timeline: "3-6 weeks"
    },
    {
      id: 5,
      icon: <FaSearch className="text-4xl text-orange-500" />,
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
      pricing: "Starting from $800/month",
      timeline: "Ongoing service"
    },
    {
      id: 6,
      icon: <FaCloud className="text-4xl text-cyan-500" />,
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
      pricing: "Starting from $1,200",
      timeline: "2-4 weeks"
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
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 bg-black text-white overflow-hidden">        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-6 text-center">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive digital solutions to transform your business and accelerate growth
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center gap-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div>
              <div className="text-3xl font-bold">100+</div>
              <div className="text-blue-200">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-blue-200">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold">5+</div>
              <div className="text-blue-200">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-blue-200">Support Available</div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Services Grid */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What We Offer</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to deployment, we provide end-to-end digital solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-l-4 border-blue-500"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}                onClick={() => setActiveService(index)}
              >                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                
                <div className="space-y-3 mb-6">                  {service.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-300">
                      <FaCheckCircle className="text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Starting from</span>
                    <span className="font-bold text-blue-400">{service.pricing}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Timeline</span>
                    <span className="font-semibold text-gray-300">{service.timeline}</span>
                  </div>
                </div>

                <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center">
                  Learn More <FaArrowRight className="ml-2" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details Modal */}
      {activeService !== null && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setActiveService(null)}
        >
          <motion.div 
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                    {services[activeService].icon}
                    <h3 className="text-3xl font-bold text-white ml-4">
                    {services[activeService].title}
                  </h3>
                </div>                  <button 
                    onClick={() => setActiveService(null)}
                    className="text-gray-400 hover:text-white text-2xl"
                  >
                    ×
                  </button>
                </div>

                <p className="text-lg text-gray-300 mb-8">{services[activeService].description}</p>                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-4">Features Included</h4>
                    <div className="space-y-3">
                      {services[activeService].features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <FaCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>                  <div>
                    <h4 className="text-xl font-bold text-white mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {services[activeService].technologies.map((tech, idx) => (
                        <span 
                          key={idx}
                          className="bg-gray-800 text-blue-400 px-3 py-1 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-300">Investment</span>
                        <span className="text-xl font-bold text-blue-400">
                        {services[activeService].pricing}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-700">Timeline</span>
                      <span className="text-lg font-semibold text-gray-800">
                        {services[activeService].timeline}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <Link 
                  href="/contact"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-center"
                >
                  Get Quote
                </Link>
                <Link 
                  href="/portfolio"
                  className="flex-1 border-2 border-blue-500 text-blue-500 py-3 px-6 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 text-center"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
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
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                    {step.step}
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-600"></div>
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
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose VeBuild?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver exceptional results through expertise, dedication, and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's discuss your ideas and create something amazing together
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center"
            >
              Get Free Quote <FaArrowRight className="ml-2" />
            </Link>
            <Link 
              href="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 inline-flex items-center justify-center"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPageClient;
