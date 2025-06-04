'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaShieldAlt, FaUserShield, FaLock, FaEye, FaCookie, FaEnvelope } from 'react-icons/fa';
import Footer from '@/components/Footer';

const PrivacyPolicyClient = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: <FaEye className="text-blue-500" />,
      content: [
        {
          subtitle: 'Personal Information',
          text: 'We collect information you provide directly to us, such as when you create an account, contact us, or use our services. This may include your name, email address, phone number, company information, and project requirements.'
        },
        {
          subtitle: 'Usage Information',
          text: 'We automatically collect certain information about your use of our website, including your IP address, browser type, operating system, referring URLs, access times, and pages viewed.'
        },
        {
          subtitle: 'Cookies and Tracking',
          text: 'We use cookies and similar tracking technologies to collect information about your browsing activities and to provide personalized experiences. You can control cookie preferences through your browser settings.'
        }
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: <FaCookie className="text-green-500" />,
      content: [
        {
          subtitle: 'Service Provision',
          text: 'We use your information to provide, maintain, and improve our services, process transactions, send administrative information, and respond to your inquiries.'
        },
        {
          subtitle: 'Communication',
          text: 'We may use your contact information to send you updates about our services, marketing communications (with your consent), and important notices about changes to our terms or policies.'
        },
        {
          subtitle: 'Analytics and Improvement',
          text: 'We analyze usage patterns to understand how our services are used, identify areas for improvement, and develop new features and services.'
        }
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing and Disclosure',
      icon: <FaUserShield className="text-purple-500" />,
      content: [
        {
          subtitle: 'Service Providers',
          text: 'We may share your information with third-party service providers who perform services on our behalf, such as hosting, analytics, customer support, and payment processing.'
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose your information if required by law, legal process, or government request, or to protect our rights, property, or safety, or that of others.'
        },
        {
          subtitle: 'Business Transfers',
          text: 'In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction, subject to appropriate confidentiality protections.'
        }
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: <FaLock className="text-red-500" />,
      content: [
        {
          subtitle: 'Security Measures',
          text: 'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.'
        },
        {
          subtitle: 'Data Encryption',
          text: 'All sensitive data is encrypted in transit using SSL/TLS protocols and at rest using industry-standard encryption methods.'
        },
        {
          subtitle: 'Access Controls',
          text: 'We limit access to your personal information to employees, contractors, and agents who need it for business purposes and are bound by confidentiality obligations.'
        }
      ]
    },
    {
      id: 'your-rights',
      title: 'Your Rights and Choices',
      icon: <FaShieldAlt className="text-orange-500" />,
      content: [
        {
          subtitle: 'Access and Correction',
          text: 'You have the right to access, update, or correct your personal information. You can do this by logging into your account or contacting us directly.'
        },
        {
          subtitle: 'Data Portability',
          text: 'You have the right to request a copy of your personal information in a structured, machine-readable format for transfer to another service provider.'
        },
        {
          subtitle: 'Deletion',
          text: 'You may request deletion of your personal information, subject to certain legal and contractual restrictions. We will respond to such requests within a reasonable timeframe.'
        },
        {
          subtitle: 'Marketing Communications',
          text: 'You can opt out of receiving marketing communications from us by following the unsubscribe instructions in our emails or contacting us directly.'
        }
      ]
    }
  ];

  const lastUpdated = "January 15, 2024";
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >            <FaShieldAlt className="text-6xl mb-6 mx-auto text-white" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Privacy Policy</h1>
            <p className="text-xl md:text-2xl mb-6 text-gray-300">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-gray-400">
              Last updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>      {/* Table of Contents */}
      <section className="py-12 bg-gray-900 border-b border-gray-700">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Table of Contents</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 hover:text-blue-400 transition-all duration-300 text-white"
                >
                  <div className="text-xl mr-3">{section.icon}</div>
                  <span className="font-medium">{section.title}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>      {/* Introduction */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg mb-8">
              <h2 className="text-3xl font-bold text-white mb-6">Introduction</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  Welcome to VeBuild. We are committed to protecting your personal information and your right to privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you 
                  visit our website or use our services.
                </p>
                <p className="mb-4">
                  By using our services, you agree to the collection and use of information in accordance with this policy. 
                  We will not use or share your information with anyone except as described in this Privacy Policy.
                </p>
                <p>
                  If you have any questions or concerns about this policy, please contact us at{' '}
                  <a href="mailto:privacy@vebuild.com" className="text-blue-400 hover:underline">
                    privacy@vebuild.com
                  </a>.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Main Sections */}
      {sections.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className="py-12 bg-black">
          <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: sectionIndex * 0.1 }}
            >
              <div className="bg-gray-800 rounded-xl p-8 shadow-lg mb-8">
                <div className="flex items-center mb-6">
                  <div className="text-3xl mr-4">{section.icon}</div>
                  <h2 className="text-3xl font-bold text-white">{section.title}</h2>
                </div>
                
                <div className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="border-l-4 border-blue-500 pl-6">
                      <h3 className="text-xl font-semibold text-white mb-3">{item.subtitle}</h3>
                      <p className="text-gray-300 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}      {/* Data Retention */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Data Retention</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  We retain your personal information only for as long as necessary to fulfill the purposes for which 
                  it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.
                </p>
                <p className="mb-4">
                  When determining the appropriate retention period, we consider the amount, nature, and sensitivity of 
                  the personal information, the potential risk of harm from unauthorized use or disclosure, the purposes 
                  for which we process your personal information, and applicable legal requirements.
                </p>
                <p>
                  In some circumstances, we may anonymize your personal information so that it can no longer be associated 
                  with you, in which case we may use such information without further notice to you.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* International Transfers */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">International Data Transfers</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  Your information may be transferred to and processed in countries other than your own. These countries 
                  may have data protection laws that are different from the laws of your country.
                </p>
                <p className="mb-4">
                  We take appropriate measures to ensure that any international transfer of personal information is 
                  subject to appropriate safeguards and that your privacy rights continue to be protected.
                </p>
                <p>
                  By using our services, you consent to the transfer of your information to the United States and other 
                  countries where we operate.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Children's Privacy */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Children's Privacy</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  Our services are not intended for children under the age of 13. We do not knowingly collect personal 
                  information from children under 13. If you are a parent or guardian and believe that your child has 
                  provided us with personal information, please contact us.
                </p>
                <p>
                  If we become aware that we have collected personal information from children under age 13 without 
                  verification of parental consent, we take steps to remove that information from our servers.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Changes to Policy */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Changes to This Privacy Policy</h2>
              <div className="prose prose-lg text-gray-300">
                <p className="mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                  the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
                <p className="mb-4">
                  We recommend that you review this Privacy Policy periodically for any changes. Changes to this 
                  Privacy Policy are effective when they are posted on this page.
                </p>
                <p>
                  If we make material changes to this Privacy Policy, we will provide you with prominent notice as 
                  appropriate under the circumstances, such as by sending you an email notification.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>      {/* Contact Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <FaEnvelope className="text-5xl mb-6 mx-auto text-white" />
            <h2 className="text-4xl font-bold mb-6 text-white">Questions About Our Privacy Policy?</h2>
            <p className="text-xl text-gray-300 mb-8">
              If you have any questions about this Privacy Policy or our data practices, we're here to help.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8 text-center">
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="font-bold mb-2 text-white">Email Us</h3>
                <a 
                  href="mailto:legal@vebuild.com" 
                  className="text-blue-400 hover:text-blue-300 text-lg font-medium underline decoration-blue-400/50 hover:decoration-blue-300 transition-all duration-200 block"
                >
                  projects@vebuild.com
                </a>
              </div>              
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="font-bold mb-2 text-white">Call Us</h3>
                <a 
                  href="tel:+94702047140" 
                  className="text-green-400 hover:text-green-300 text-lg font-medium underline decoration-green-400/50 hover:decoration-green-300 transition-all duration-200 block"
                >
                  +94 (70) 204-7140
                </a>
              </div>
            </div>            
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PrivacyPolicyClient;
