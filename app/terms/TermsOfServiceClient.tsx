'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  FaGavel, 
  FaUserTie, 
  FaHandshake, 
  FaExclamationTriangle, 
  FaShieldAlt, 
  FaCreditCard,
  FaEnvelope,
  FaPhone,
  FaFileContract,
  FaArrowUp,
  FaChevronDown,
  FaChevronRight,
  FaClock,
  FaCheckCircle
} from 'react-icons/fa';
import Footer from '../../components/Footer';

const TermsOfServiceClient = () => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [readingSections, setReadingSections] = useState<string[]>([]);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll position and active section
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / maxScroll) * 100;
      
      setScrollProgress(progress);
      setShowScrollTop(scrolled > 500);

      // Find active section based on scroll position
      const sections = document.querySelectorAll('[data-section]');
      let current = '';
      
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop - 200;
        if (scrolled >= sectionTop) {
          current = section.getAttribute('data-section') || '';
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -100; // Offset for fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      markSectionAsRead(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markSectionAsRead = (sectionId: string) => {
    if (!readingSections.includes(sectionId)) {
      setReadingSections([...readingSections, sectionId]);
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };  const sections = [
    {
      id: 'acceptance',
      number: '1',
      title: 'Acceptance of Terms',
      icon: <FaHandshake className="text-blue-500" />,
      estimatedTime: '2 min read',
      content: [
        {
          subtitle: 'Agreement to Terms',
          text: 'By accessing and using VeBuild\'s website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.'
        },
        {
          subtitle: 'Legal Age Requirement',
          text: 'You must be at least 18 years old to use our services. By using our services, you represent and warrant that you are at least 18 years of age.'
        },
        {
          subtitle: 'Authority to Enter Agreement',
          text: 'If you are entering into this agreement on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these terms.'
        }
      ]
    },
    {
      id: 'services',
      number: '2',
      title: 'Description of Services',
      icon: <FaUserTie className="text-green-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Web Development Services',
          text: 'VeBuild provides custom web development, design, and digital marketing services. Our services include but are not limited to website design and development, e-commerce solutions, mobile applications, and digital consulting.'
        },
        {
          subtitle: 'Service Modifications',
          text: 'We reserve the right to modify, suspend, or discontinue any part of our services at any time. We will provide reasonable notice of any significant changes to our services.'
        },
        {
          subtitle: 'Third-Party Services',
          text: 'Our services may integrate with third-party services and tools. We are not responsible for the availability, functionality, or terms of service of third-party providers.'
        }
      ]
    },
    {
      id: 'user-obligations',
      number: '3',
      title: 'User Obligations and Responsibilities',
      icon: <FaFileContract className="text-purple-500" />,
      estimatedTime: '4 min read',
      content: [
        {
          subtitle: 'Accurate Information',
          text: 'You agree to provide accurate, current, and complete information when requested and to update such information to maintain its accuracy.'
        },
        {
          subtitle: 'Prohibited Uses',
          text: 'You may not use our services for any unlawful purpose, to violate any local, state, national, or international law, or to transmit any harassing, libelous, abusive, threatening, harmful, vulgar, obscene, or otherwise objectionable material.'
        },
        {
          subtitle: 'Content Responsibility',
          text: 'You are solely responsible for any content you provide to us, including text, images, and other materials. You warrant that you have the right to use and provide such content.'
        },
        {
          subtitle: 'Cooperation',
          text: 'You agree to cooperate with us in good faith during the development process, including providing timely feedback, approvals, and any necessary materials or information.'
        }
      ]
    },
    {
      id: 'payment-terms',
      number: '4',
      title: 'Payment Terms and Billing',
      icon: <FaCreditCard className="text-red-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Payment Schedule',
          text: 'Payment terms will be specified in individual project agreements. Typically, we require a deposit before work begins, with remaining payments due according to project milestones or upon completion.'
        },
        {
          subtitle: 'Late Payments',
          text: 'Late payments may result in suspension of services and may incur additional fees. We reserve the right to charge interest on overdue amounts at a rate of 1.5% per month or the maximum rate permitted by law.'
        },
        {
          subtitle: 'Refunds',
          text: 'Refund policies will be specified in individual project agreements. Generally, deposits and payments for completed work are non-refundable, but we will work with clients to resolve any issues.'
        },
        {
          subtitle: 'Taxes',
          text: 'All prices are exclusive of taxes. You are responsible for paying all applicable taxes, duties, and other governmental charges.'
        }
      ]
    },
    {
      id: 'intellectual-property',
      number: '5',
      title: 'Intellectual Property Rights',
      icon: <FaShieldAlt className="text-orange-500" />,
      estimatedTime: '4 min read',
      content: [
        {
          subtitle: 'Ownership of Deliverables',
          text: 'Upon full payment, you will own the custom code and design elements created specifically for your project. This does not include our proprietary tools, frameworks, or methodologies.'
        },
        {
          subtitle: 'VeBuild Property',
          text: 'VeBuild retains ownership of all proprietary tools, techniques, know-how, and technologies used in providing services. This includes our development frameworks, project management tools, and business processes.'
        },
        {
          subtitle: 'Third-Party Rights',
          text: 'Some components of your project may be subject to third-party licenses (such as open-source libraries). You are responsible for complying with any applicable third-party license terms.'
        },
        {
          subtitle: 'Portfolio Rights',
          text: 'Unless otherwise agreed in writing, VeBuild reserves the right to display completed projects in our portfolio and marketing materials.'
        }
      ]
    },
    {
      id: 'warranties-disclaimers',
      number: '6',
      title: 'Warranties and Disclaimers',
      icon: <FaExclamationTriangle className="text-yellow-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Service Warranty',
          text: 'We warrant that our services will be performed in a professional and workmanlike manner in accordance with industry standards. We will correct any defects in our work at no additional charge for a period specified in your project agreement.'
        },
        {
          subtitle: 'Disclaimer of Other Warranties',
          text: 'Except as expressly stated, our services are provided "as is" without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.'
        },
        {
          subtitle: 'Third-Party Services',
          text: 'We disclaim all warranties regarding third-party services, hosting providers, payment processors, and other vendors that may be integrated into your project.'
        }
      ]
    },
    {
      id: 'project-deliverables',
      number: '8',
      title: 'Project Deliverables and Timeline',
      icon: <FaFileContract className="text-cyan-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Project Scope and Deliverables',
          text: 'All project deliverables, timelines, and specifications will be outlined in a separate project agreement or statement of work. Changes to the scope may result in additional costs and timeline adjustments.'
        },
        {
          subtitle: 'Timeline and Milestones',
          text: 'Project timelines are estimates based on the information provided and assume timely feedback and approvals from the client. Delays in client feedback, content provision, or approvals may result in project timeline extensions.'
        },
        {
          subtitle: 'Testing and Quality Assurance',
          text: 'We conduct thorough testing across modern browsers and devices. However, we cannot guarantee identical appearance or functionality across all possible browser and device combinations, particularly older or obsolete versions.'
        },
        {
          subtitle: 'Client Review and Approval',
          text: 'Clients have 14 days to review and request revisions for each project milestone. Failure to provide feedback within this timeframe will be considered approval of the deliverable.'
        }
      ]
    },
    {
      id: 'hosting-maintenance',
      number: '9',
      title: 'Hosting and Maintenance Services',
      icon: <FaShieldAlt className="text-emerald-500" />,
      estimatedTime: '4 min read',
      content: [
        {
          subtitle: 'Hosting Services',
          text: 'If we provide hosting services, uptime guarantees and service level agreements will be specified in separate hosting agreements. We are not responsible for downtime caused by third-party hosting providers.'
        },
        {
          subtitle: 'Website Maintenance',
          text: 'Ongoing maintenance services, including updates, security patches, and content updates, are available under separate maintenance agreements. Without a maintenance agreement, clients are responsible for all website updates and security.'
        },
        {
          subtitle: 'Backup and Data Recovery',
          text: 'While we implement backup procedures, clients are ultimately responsible for maintaining their own backups. We recommend regular offsite backups and cannot guarantee data recovery in all circumstances.'
        },
        {
          subtitle: 'Third-Party Integrations',
          text: 'Websites may integrate with third-party services (payment processors, social media, etc.). We are not responsible for changes, outages, or discontinuation of third-party services that may affect website functionality.'
        }
      ]
    },
    {
      id: 'content-materials',
      number: '10',
      title: 'Content and Materials Provided by Client',
      icon: <FaUserTie className="text-pink-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Content Ownership and Rights',
          text: 'You warrant that you own or have the necessary rights to all content, images, text, and materials provided to us. You grant us a license to use these materials in connection with your project.'
        },
        {
          subtitle: 'Content Quality and Format',
          text: 'We will work with content in the format provided, but cannot guarantee quality improvements for low-resolution images or poorly formatted text. High-quality source materials result in better final products.'
        },
        {
          subtitle: 'SEO and Content Optimization',
          text: 'While we implement SEO best practices, search engine ranking depends on many factors including content quality, ongoing optimization, and algorithm changes that are beyond our control.'
        },
        {
          subtitle: 'Content Liability',
          text: 'You are solely responsible for the accuracy, legality, and appropriateness of all content provided. We are not responsible for any claims arising from client-provided content.'
        }
      ]
    },
    {
      id: 'technical-limitations',
      number: '11',
      title: 'Technical Limitations and Browser Support',
      icon: <FaExclamationTriangle className="text-amber-500" />,
      estimatedTime: '2 min read',
      content: [
        {
          subtitle: 'Browser Compatibility',
          text: 'Websites are developed and tested for modern browsers (Chrome, Firefox, Safari, Edge). Support for Internet Explorer or other legacy browsers may require additional development time and costs.'
        },
        {
          subtitle: 'Mobile Responsiveness',
          text: 'We develop responsive websites that adapt to various screen sizes. However, the exact appearance may vary across different devices and orientations based on content and design constraints.'
        },
        {
          subtitle: 'Performance Optimization',
          text: 'We implement performance best practices, but actual loading speeds depend on various factors including hosting, internet connection, device capabilities, and content size.'
        },        {
          subtitle: 'Accessibility Compliance',
          text: 'While we strive to follow accessibility guidelines, full WCAG compliance may require additional development time and ongoing maintenance. Specific accessibility requirements should be discussed during project planning.'
        }
      ]
    },
    {
      id: 'account-registration',
      number: '7',
      title: 'Account Registration and Security',
      icon: <FaUserTie className="text-violet-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Account Creation',
          text: 'To access certain features of our services, you may need to create an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.'
        },
        {
          subtitle: 'Account Security',
          text: 'You are responsible for maintaining the confidentiality of your account credentials, including your username and password. You agree to notify us immediately of any unauthorized access to or use of your account.'
        },
        {
          subtitle: 'Account Termination',
          text: 'We reserve the right to suspend or terminate your account at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.'
        },        {
          subtitle: 'Account Responsibility',
          text: 'You are responsible for all activities that occur under your account. We recommend using strong passwords and enabling two-factor authentication when available.'
        }
      ]
    },
    {
      id: 'refund-policy',
      number: '13',
      title: 'Refund and Cancellation Policy',
      icon: <FaCreditCard className="text-rose-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Project Refunds',
          text: 'Refund policies vary by project type and will be specified in individual project agreements. Generally, deposits and payments for completed work phases are non-refundable, but we will work with clients to resolve any issues.'
        },
        {
          subtitle: 'Satisfaction Guarantee',
          text: 'We offer a satisfaction guarantee for our services. If you are not satisfied with completed work that meets the agreed specifications, we will work with you to address concerns or provide reasonable revisions.'
        },
        {
          subtitle: 'Cancellation Terms',
          text: 'Either party may cancel a project with written notice. You are responsible for payment of all work completed up to the cancellation date. Cancellation fees may apply as specified in your project agreement.'
        },
        {
          subtitle: 'Refund Processing',
          text: 'Approved refunds will be processed within 10-15 business days using the original payment method. Processing times may vary depending on your bank or payment provider.'
        }
      ]
    },
    {
      id: 'electronic-communications',
      number: '14',
      title: 'Electronic Communications and Consent',
      icon: <FaEnvelope className="text-teal-500" />,
      estimatedTime: '2 min read',
      content: [
        {
          subtitle: 'Consent to Electronic Communications',
          text: 'By using our services, you consent to receive electronic communications from us. These communications may include notices about your account, project updates, confirmations, and other transactional information.'
        },
        {
          subtitle: 'Communication Methods',
          text: 'We may communicate with you via email, SMS, phone calls, project management platforms, or through notifications on our website. You agree to keep your contact information current.'
        },
        {
          subtitle: 'Opt-out Rights',
          text: 'You may opt out of promotional communications at any time, but you cannot opt out of essential communications related to your projects or account, such as security notices or project updates.'
        },
        {
          subtitle: 'Communication Security',
          text: 'While we use reasonable security measures, electronic communications may not be secure. Do not include sensitive information like passwords or financial details in regular communications.'
        }
      ]
    },
    {
      id: 'changes-terms',
      number: '15',
      title: 'Changes to Terms of Service',
      icon: <FaFileContract className="text-amber-500" />,
      estimatedTime: '2 min read',
      content: [
        {
          subtitle: 'Right to Modify',
          text: 'We reserve the right to modify these Terms of Service at any time. Changes may be necessary due to legal requirements, business changes, or to improve our services.'
        },
        {
          subtitle: 'Notice of Changes',
          text: 'We will provide notice of material changes by email, website notification, or other appropriate means. Notice will be provided at least 30 days before changes take effect, except for changes required by law.'
        },
        {
          subtitle: 'Acceptance of Changes',
          text: 'Your continued use of our services after changes take effect constitutes acceptance of the new terms. If you do not agree to the changes, you should discontinue using our services.'
        },
        {
          subtitle: 'Version Control',
          text: 'We will maintain version history of our Terms of Service and indicate the effective date of each version. The most current version will always be available on our website.'
        }
      ]
    },
    {
      id: 'limitation-liability',
      number: '16',
      title: 'Limitation of Liability',
      icon: <FaGavel className="text-indigo-500" />,
      estimatedTime: '2 min read',
      content: [
        {
          subtitle: 'Limitation of Damages',
          text: 'In no event shall VeBuild be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities.'
        },        {
          subtitle: 'Maximum Liability',
          text: 'Our total liability to you for any claims arising out of or related to our services shall not exceed the total amount paid by you to VeBuild for the specific services giving rise to the claim.'
        },
        {
          subtitle: 'Time Limitation',
          text: 'Any claim against VeBuild must be brought within one (1) year after the cause of action arises, or such claim will be forever barred.'
        },
        {
          subtitle: 'Web Development Specific Limitations',
          text: 'We are not liable for damages caused by third-party services, hosting downtime, browser compatibility issues, or technical limitations beyond our control. Our liability for website performance is limited to correction of coding errors in our work.'
        }
      ]
    },
    {
      id: 'data-protection',
      number: '17',
      title: 'Data Protection and Privacy',
      icon: <FaShieldAlt className="text-green-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Privacy Policy',
          text: 'Our collection, use, and protection of your personal information is governed by our Privacy Policy, which is incorporated into these terms by reference. Please review our Privacy Policy to understand our practices.'
        },
        {
          subtitle: 'Client Data Security',
          text: 'We implement reasonable security measures to protect client data during development and hosting. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.'
        },
        {
          subtitle: 'Data Retention',
          text: 'We retain client data for the duration necessary to provide services and as required by law. Upon project completion and final payment, we may retain copies for portfolio purposes with your consent.'
        },
        {
          subtitle: 'Third-Party Services',
          text: 'Websites we develop may integrate with third-party services that have their own privacy policies. We are not responsible for the privacy practices of third-party services integrated into your website.'
        }
      ]
    },
    {
      id: 'dispute-resolution',
      number: '18',
      title: 'Dispute Resolution Process',
      icon: <FaHandshake className="text-blue-500" />,
      estimatedTime: '3 min read',
      content: [
        {
          subtitle: 'Informal Resolution',
          text: 'Before filing any formal claim against us, you agree to try to resolve the dispute informally by contacting us at legal@vebuild.com with a description of your concern. We will try to resolve the dispute within thirty (30) days of receipt.'
        },
        {
          subtitle: 'Mediation',
          text: 'If informal resolution is unsuccessful, disputes shall first be addressed through mediation with a mutually agreed upon mediator. Each party will bear their own costs for mediation.'
        },
        {
          subtitle: 'Arbitration',
          text: 'If mediation fails, any remaining disputes shall be settled by binding arbitration in accordance with the Commercial Arbitration Rules of the American Arbitration Association.'
        },        {
          subtitle: 'Class Action Waiver',
          text: 'You agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action.'
        }
      ]
    }
  ];
  
  const lastUpdated = "June 5, 2025";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  return (
    <div className="min-h-screen bg-black relative">
        {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0, rotate: 180 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 group"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              duration: 0.4 
            }}
          >            {/* Background with gradient and glow effect */}
            <div className="relative opacity-50 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur-lg opacity-20 group-hover:opacity-60 transition-opacity duration-300 scale-110"></div>
              
              {/* Main button */}
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600/80 via-blue-700/80 to-purple-700/80 hover:from-blue-500 hover:via-blue-600 hover:to-purple-600 rounded-lg shadow-2xl border border-blue-400/20 group-hover:border-blue-300/50 transition-all duration-300 flex items-center justify-center">
                {/* Inner glow */}
                <div className="absolute inset-1 bg-gradient-to-br from-white/5 group-hover:from-white/10 to-transparent rounded-md transition-all duration-300"></div>
                
                {/* Icon */}
                <FaArrowUp className="text-lg text-white/70 group-hover:text-white drop-shadow-lg relative z-10 transition-colors duration-300" />
                
                {/* Ripple effect on hover */}
                <div className="absolute inset-0 rounded-lg bg-white/20 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-40">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
          style={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>      {/* Hero Section */}
      <section className="relative pt-96 pb-48 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-black"></div>
        <div className="relative container mx-auto px-6">
          <motion.div 
            className="max-w-7xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          ><motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 260, damping: 20 }}
              className="mb-20"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <FaGavel className="text-7xl mb-8 mx-auto text-white drop-shadow-2xl relative z-10" />
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-16 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Terms of Service
            </motion.h1>            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.7 }}
              className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-12 max-w-md"
            />
            
            <motion.p 
              className="text-lg md:text-xl lg:text-2xl mb-16 text-gray-300 leading-relaxed max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              Comprehensive legal terms and conditions governing the use of VeBuild's web development services, 
              ensuring transparency and protection for both our clients and our business.
            </motion.p>
            
            <motion.div 
              className="inline-flex items-center gap-4 text-gray-300 bg-gray-800/70 backdrop-blur-xl rounded-full px-10 py-5 border border-gray-600/50 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              whileHover={{ 
                scale: 1.05, 
                borderColor: "rgb(59 130 246 / 0.5)",
                backgroundColor: "rgb(55 65 81 / 0.8)"
              }}
            >
              <div className="flex items-center gap-3">
                <FaClock className="text-blue-400 text-xl" />
                <span className="font-medium text-lg">Last updated:</span>
              </div>
              <span className="text-blue-200 font-semibold text-lg">{lastUpdated}</span>
            </motion.div>            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-24"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-gray-400 cursor-pointer hover:text-blue-400 transition-colors duration-300"
                onClick={() => scrollToSection('acceptance')}
              >
                <div className="flex flex-col items-center gap-3">
                  <span className="text-sm font-medium uppercase tracking-wider">Scroll to explore</span>
                  <div className="relative">
                    <FaChevronDown className="text-2xl" />
                    <motion.div
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 text-blue-400"
                    >
                      <FaChevronDown className="text-2xl" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>      {/* Interactive Table of Contents */}
      <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 border-b border-gray-700/50">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="text-center mb-20">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">Navigate Our Terms</h3>
              <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">Jump to any section or read through completely for comprehensive understanding</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border transition-all duration-300 group relative overflow-hidden ${
                      activeSection === section.id 
                        ? 'border-blue-500 shadow-blue-500/20 shadow-lg' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {/* Background Animation */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                            activeSection === section.id 
                              ? 'bg-blue-500 border-blue-400 text-white' 
                              : 'bg-gray-700 border-gray-600 text-gray-300 group-hover:border-blue-400 group-hover:text-blue-400'
                          }`}>
                            {section.number}
                          </div>
                          <div className={`text-2xl transition-colors duration-300 ${
                            activeSection === section.id ? 'text-blue-400' : 'text-gray-400 group-hover:text-blue-400'
                          }`}>
                            {section.icon}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-white mb-2 group-hover:text-blue-100 transition-colors">
                            {section.title}
                          </h3>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="flex items-center gap-2">
                              {readingSections.includes(section.id) && (
                                <FaCheckCircle className="text-green-400 text-sm" />
                              )}
                              <span className="text-gray-400">
                                {section.content.length} subsection{section.content.length !== 1 ? 's' : ''}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-500">
                              <FaClock className="text-xs" />
                              <span className="text-xs">{section.estimatedTime}</span>
                            </div>
                          </div>
                        </div>
                        <FaChevronRight className="text-gray-500 group-hover:text-blue-400 transition-colors" />
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>            {/* Reading Progress Indicator */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 text-center"
            >
              <div className="inline-flex items-center gap-3 bg-gray-800/50 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-700/50">
                <span className="text-gray-300">Reading Progress:</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(readingSections.length / sections.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="text-blue-400 font-semibold">
                    {Math.round((readingSections.length / sections.length) * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>      {/* Enhanced Introduction */}
      <section className="py-12 bg-black" data-section="introduction">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-10 shadow-2xl border border-gray-700/50 relative overflow-hidden mb-12">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-600/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-600/20 rounded-xl border border-blue-500/30">
                    <FaFileContract className="text-2xl text-blue-400" />
                  </div>
                  <h2 className="text-4xl font-bold text-white">Introduction</h2>
                </div>
                
                <div className="prose prose-lg text-gray-300 space-y-6">
                  <motion.p 
                    className="text-lg leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    Welcome to <span className="text-blue-400 font-semibold">VeBuild's Terms of Service</span>. 
                    These terms govern your use of our website, services, and any related applications or tools we provide. 
                    Please read these terms carefully before using our services.
                  </motion.p>
                  
                  <motion.div 
                    className="bg-blue-600/10 border border-blue-500/30 rounded-lg p-6"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <p className="text-blue-200 leading-relaxed">
                      <strong>Important:</strong> These terms constitute a legally binding agreement between you and VeBuild. 
                      By accessing or using our services, you agree to be bound by these terms and our Privacy Policy.
                    </p>
                  </motion.div>
                  
                  <motion.p 
                    className="text-lg leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    If you have any questions about these terms, please contact us at{' '}
                    <a 
                      href="mailto:legal@vebuild.com" 
                      className="text-blue-400 hover:text-blue-300 underline decoration-blue-400/50 hover:decoration-blue-300 transition-all duration-200"
                    >
                      legal@vebuild.com
                    </a>{' '}
                    before using our services.
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Enhanced Main Sections */}
      {sections.map((section, sectionIndex) => (
        <section 
          key={section.id} 
          id={section.id} 
          data-section={section.id}
          className="py-12 bg-black"
        >
          <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-6xl mx-auto mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              onViewportEnter={() => markSectionAsRead(section.id)}
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden mb-12">
                {/* Section Header */}
                <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-10 border-b border-gray-600/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-black/30 rounded-xl border border-gray-600/50">
                        <div className="text-4xl">{section.icon}</div>
                      </div>
                      <div>
                        <h2 className="text-4xl font-bold text-white mb-2">{section.title}</h2>
                        <p className="text-gray-300">
                          {section.content.length} subsection{section.content.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="p-3 bg-black/30 rounded-lg border border-gray-600/50 hover:bg-black/50 transition-all duration-200"
                    >
                      <motion.div
                        animate={{ rotate: expandedSections.includes(section.id) ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FaChevronDown className="text-gray-400" />
                      </motion.div>
                    </button>
                  </div>
                </div>
                
                {/* Section Content */}
                <AnimatePresence>
                  <motion.div 
                    className="p-10"
                    initial={{ height: 'auto', opacity: 1 }}
                    animate={{ 
                      height: expandedSections.includes(section.id) ? 0 : 'auto',
                      opacity: expandedSections.includes(section.id) ? 0 : 1 
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="space-y-10">
                      {section.content.map((item, itemIndex) => (
                        <motion.div
                          key={itemIndex}
                          className="group"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: itemIndex * 0.1 }}
                        >
                          <div className="relative pl-8 border-l-4 border-blue-500/50 hover:border-blue-400 transition-colors duration-300">
                            {/* Gradient Background on Hover */}
                            <div className="absolute inset-0 -ml-8 bg-gradient-to-r from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-r-lg"></div>
                            
                            <div className="relative z-10">
                              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-100 transition-colors">
                                {item.subtitle}
                              </h3>
                              <p className="text-gray-300 leading-relaxed text-lg group-hover:text-gray-200 transition-colors">
                                {item.text}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>
      ))}      {/* Termination */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-10 shadow-lg mb-12">
              <h2 className="text-3xl font-bold text-white mb-8">Termination</h2>
              <div className="space-y-8">
                <div className="border-l-4 border-red-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Termination by VeBuild</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We may terminate or suspend your access to our services immediately, without prior notice or liability, 
                    if you breach these Terms of Service or engage in conduct that we deem inappropriate or harmful.
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Termination by User</h3>
                  <p className="text-gray-300 leading-relaxed">
                    You may terminate your relationship with us at any time. However, you remain responsible for 
                    all charges incurred up to the date of termination.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Effect of Termination</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Upon termination, your right to use our services will cease immediately. Provisions that by their 
                    nature should survive termination shall survive, including ownership provisions, warranty disclaimers, 
                    and limitations of liability.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Indemnification */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-10 shadow-lg mb-12">
              <h2 className="text-3xl font-bold text-white mb-8">Indemnification</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  You agree to indemnify, defend, and hold harmless VeBuild, its officers, directors, employees, 
                  agents, and affiliates from and against any and all claims, damages, obligations, losses, 
                  liabilities, costs, or debt, and expenses (including but not limited to attorney's fees) arising from:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Your use of and access to our services</li>
                  <li>Your violation of any term of these Terms of Service</li>
                  <li>Your violation of any third-party right, including intellectual property rights</li>
                  <li>Any content or materials you provide to us</li>
                  <li>Any claim that your use of our services caused damage to a third party</li>
                </ul>
                <p>
                  This indemnification obligation will survive the termination of these Terms of Service and 
                  your relationship with VeBuild.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Governing Law */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-10 shadow-lg mb-12">
              <h2 className="text-3xl font-bold text-white mb-8">Governing Law and Dispute Resolution</h2>
              <div className="space-y-8">
                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Governing Law</h3>
                  <p className="text-gray-300 leading-relaxed">
                    These Terms of Service and any dispute arising out of or related to these terms or our services 
                    shall be governed by and construed in accordance with the laws of [Your State/Country], without 
                    regard to its conflict of law provisions.
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Dispute Resolution</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Any disputes arising from these terms or our services shall first be addressed through good faith 
                    negotiations. If unsuccessful, disputes shall be resolved through binding arbitration in accordance 
                    with the rules of the American Arbitration Association.
                  </p>
                </div>
                <div className="border-l-4 border-teal-500 pl-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Jurisdiction</h3>
                  <p className="text-gray-300 leading-relaxed">
                    You agree to submit to the personal jurisdiction of the courts located in [Your City, State] 
                    for any actions for which the parties retain the right to seek injunctive or other equitable relief.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Miscellaneous */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-10 shadow-lg mb-12">
              <h2 className="text-3xl font-bold text-white mb-8">Miscellaneous Provisions</h2>
              <div className="grid md:grid-cols-2 gap-8">                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Entire Agreement</h3>
                    <p className="text-gray-300 text-sm">
                      These terms constitute the entire agreement between you and VeBuild regarding our services.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Severability</h3>
                    <p className="text-gray-300 text-sm">
                      If any provision is found unenforceable, the remaining provisions will remain in full force.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Waiver</h3>
                    <p className="text-gray-300 text-sm">
                      No waiver of any term by VeBuild shall be deemed a continuing waiver of such term.
                    </p>
                  </div>
                </div>
                <div className="space-y-6">                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Assignment</h3>
                    <p className="text-gray-300 text-sm">
                      You may not assign these terms without our written consent. We may assign these terms freely.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Force Majeure</h3>
                    <p className="text-gray-300 text-sm">
                      We are not liable for delays caused by circumstances beyond our reasonable control.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Headings</h3>
                    <p className="text-gray-300 text-sm">
                      Section headings are for convenience only and do not affect interpretation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Contact Section */}
      <section className="py-24 bg-gray-900 text-white border-t border-gray-700">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-6xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <FaEnvelope className="text-5xl mb-8 mx-auto text-blue-400" />
            <h2 className="text-4xl font-bold mb-8 text-white">Questions About These Terms?</h2>            <p className="text-xl text-gray-300 mb-12">
              If you have any questions about these Terms of Service, please don't hesitate to contact us.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <motion.div 
                className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
                whileHover={{ scale: 1.02, y: -5 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-600/20 rounded-lg border border-blue-500/30 group-hover:bg-blue-600/30 transition-colors">
                    <FaEnvelope className="text-2xl text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Legal Inquiries</h3>
                </div>
                <a 
                  href="mailto:legal@vebuild.com" 
                  className="text-blue-400 hover:text-blue-300 text-lg font-medium underline decoration-blue-400/50 hover:decoration-blue-300 transition-all duration-200 block"
                >
                  legal@vebuild.com
                </a>
                <p className="text-gray-400 text-sm mt-2">
                  For terms, legal questions, and contract inquiries
                </p>
              </motion.div>
                <motion.div 
                className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-green-500/50 transition-all duration-300 group"
                whileHover={{ scale: 1.02, y: -5 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-green-600/20 rounded-lg border border-green-500/30 group-hover:bg-green-600/30 transition-colors">
                    <FaPhone className="text-2xl text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Phone Support</h3>
                </div>
                <a 
                  href="tel:+94702047140" 
                  className="text-green-400 hover:text-green-300 text-lg font-medium underline decoration-green-400/50 hover:decoration-green-300 transition-all duration-200 block"
                >
                  +94 (70) 204-7140
                </a>
                <p className="text-gray-400 text-sm mt-2">
                  Direct line for urgent legal matters
                </p>
              </motion.div>
            </div>
            
            <motion.div 
              className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/30 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-blue-200 leading-relaxed">
                <strong>Response Time:</strong> We typically respond to legal inquiries within 1-2 business days. 
                For urgent matters, please call our phone number directly.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TermsOfServiceClient;
