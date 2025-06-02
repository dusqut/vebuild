'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  FaGavel, 
  FaUserTie, 
  FaHandshake, 
  FaExclamationTriangle, 
  FaShieldAlt, 
  FaCreditCard,
  FaEnvelope,
  FaFileContract
} from 'react-icons/fa';

const TermsOfServiceClient = () => {
  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: <FaHandshake className="text-blue-500" />,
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
      title: 'Description of Services',
      icon: <FaUserTie className="text-green-500" />,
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
      title: 'User Obligations and Responsibilities',
      icon: <FaFileContract className="text-purple-500" />,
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
      title: 'Payment Terms and Billing',
      icon: <FaCreditCard className="text-red-500" />,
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
      title: 'Intellectual Property Rights',
      icon: <FaShieldAlt className="text-orange-500" />,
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
      title: 'Warranties and Disclaimers',
      icon: <FaExclamationTriangle className="text-yellow-500" />,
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
      id: 'limitation-liability',
      title: 'Limitation of Liability',
      icon: <FaGavel className="text-indigo-500" />,
      content: [
        {
          subtitle: 'Limitation of Damages',
          text: 'In no event shall VeBuild be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities.'
        },
        {
          subtitle: 'Maximum Liability',
          text: 'Our total liability to you for any claims arising out of or related to our services shall not exceed the total amount paid by you to VeBuild for the specific services giving rise to the claim.'
        },
        {
          subtitle: 'Time Limitation',
          text: 'Any claim against VeBuild must be brought within one (1) year after the cause of action arises, or such claim will be forever barred.'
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
          >            <FaGavel className="text-6xl mb-6 mx-auto text-white" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Terms of Service</h1>
            <p className="text-xl md:text-2xl mb-6 text-gray-300">
              Legal terms and conditions governing the use of VeBuild's services and website.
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
                  Welcome to VeBuild's Terms of Service. These terms govern your use of our website, services, and 
                  any related applications or tools we provide. Please read these terms carefully before using our services.
                </p>
                <p className="mb-4">
                  These terms constitute a legally binding agreement between you and VeBuild. By accessing or using 
                  our services, you agree to be bound by these terms and our Privacy Policy.
                </p>
                <p>
                  If you have any questions about these terms, please contact us at{' '}
                  <a href="mailto:legal@vebuild.com" className="text-blue-400 hover:underline">
                    legal@vebuild.com
                  </a>{' '}
                  before using our services.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Sections */}
      {sections.map((section, sectionIndex) => (
        <section key={section.id} id={section.id} className="py-12 bg-black">
          <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: sectionIndex * 0.1 }}
            >              <div className="bg-gray-800 rounded-xl p-8 shadow-lg mb-8">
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
      ))}      {/* Termination */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Termination</h2>
              <div className="space-y-6">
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
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Indemnification</h2>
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
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Governing Law and Dispute Resolution</h2>
              <div className="space-y-6">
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
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6">Miscellaneous Provisions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Entire Agreement</h3>
                    <p className="text-gray-300 text-sm">
                      These terms constitute the entire agreement between you and VeBuild regarding our services.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Severability</h3>
                    <p className="text-gray-300 text-sm">
                      If any provision is found unenforceable, the remaining provisions will remain in full force.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Waiver</h3>
                    <p className="text-gray-300 text-sm">
                      No waiver of any term by VeBuild shall be deemed a continuing waiver of such term.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Assignment</h3>
                    <p className="text-gray-300 text-sm">
                      You may not assign these terms without our written consent. We may assign these terms freely.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Force Majeure</h3>
                    <p className="text-gray-300 text-sm">
                      We are not liable for delays caused by circumstances beyond our reasonable control.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Headings</h3>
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
      <section className="py-20 bg-gray-900 text-white border-t border-gray-700">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <FaEnvelope className="text-5xl mb-6 mx-auto text-blue-400" />
            <h2 className="text-4xl font-bold mb-6 text-white">Questions About These Terms?</h2>
            <p className="text-xl text-gray-300 mb-8">
              If you have any questions about these Terms of Service, please don't hesitate to contact us.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8 text-left">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="font-bold mb-2 text-white">Legal Inquiries</h3>
                <p className="text-gray-300">legal@vebuild.com</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="font-bold mb-2 text-white">Phone Support</h3>
                <p className="text-gray-300">+1 (555) 123-4567</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="font-bold mb-2 text-white">Business Address</h3>
                <p className="text-gray-300">123 Business St<br />City, State 12345</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 inline-flex items-center justify-center"
              >
                Contact Legal Team
              </Link>
              <Link 
                href="/privacy"
                className="border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 inline-flex items-center justify-center"
              >
                View Privacy Policy
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfServiceClient;
