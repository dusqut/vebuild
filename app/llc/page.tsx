import dynamic from 'next/dynamic';
import ErrorBoundary from '../../components/ErrorBoundary';
import QRNavbar from '../../components/QRNavbar';
import QRFooter from '../../components/QRFooter';
import Image from 'next/image';
import Link from 'next/link';

// Package data
const packages = [
  {
    name: "Starter",
    price: "$119",
    originalPrice: "$299",
    popular: false,
    features: [
      "LLC Formation in your chosen state",
      "Articles of Organization filing",
      "Registered Agent (1st year FREE)",
      "Federal EIN number",
      "Basic Operating Agreement template",
      "Business formation guide",
      "Email support"
    ],
    cta: "Get Started",
    recommended: false
  },
  {
    name: "Professional",
    price: "$249",
    originalPrice: "$449",
    popular: true,
    features: [
      "Everything in Starter package",
      "Expedited filing (2-3 business days)",
      "Customized Operating Agreement",
      "Business bank account setup assistance",
      "Business license research report",
      "Registered Agent (2 years FREE)",
      "Phone & email support",
      "Compliance calendar"
    ],
    cta: "Most Popular",
    recommended: true
  },
  {
    name: "Premium",
    price: "$349",
    originalPrice: "$599",
    popular: false,
    features: [
      "Everything in Professional package",
      "Same-day filing (where available)",
      "Business banking relationship",
      "Tax consultation (1 hour)",
      "Trademark search report",
      "Registered Agent (3 years FREE)",
      "Priority phone support",
      "Annual compliance service",
      "Business credit building guide"
    ],
    cta: "Premium Choice",
    recommended: false
  }
];

// State fees data (sample of popular states)
const stateFees = [
  { state: "Delaware", fee: "$90", processing: "1-2 weeks", popular: true },
  { state: "Wyoming", fee: "$100", processing: "1-2 weeks", popular: true },
  { state: "Nevada", fee: "$75", processing: "1-2 weeks", popular: true },
  { state: "Florida", fee: "$125", processing: "1-2 weeks", popular: true },
  { state: "Texas", fee: "$300", processing: "2-3 weeks", popular: true },
  { state: "California", fee: "$70", processing: "2-3 weeks", popular: true },
  { state: "New York", fee: "$200", processing: "2-3 weeks", popular: false },
  { state: "Illinois", fee: "$150", processing: "2-3 weeks", popular: false },
  { state: "Georgia", fee: "$100", processing: "1-2 weeks", popular: false },
  { state: "North Carolina", fee: "$125", processing: "2-3 weeks", popular: false },
  { state: "Colorado", fee: "$50", processing: "1-2 weeks", popular: false },
  { state: "Arizona", fee: "$50", processing: "1-2 weeks", popular: false },
];

// Benefits data
const benefits = [
  {
    icon: "🛡️",
    title: "Personal Asset Protection",
    description: "Protect your personal assets from business liabilities and debts."
  },
  {
    icon: "💰",
    title: "Tax Advantages",
    description: "Enjoy tax benefits and deductions available to LLC business structures."
  },
  {
    icon: "⚡",
    title: "Professional Credibility",
    description: "Establish credibility with customers, vendors, and financial institutions."
  },
  {
    icon: "📊",
    title: "Business Banking",
    description: "Open business bank accounts and establish business credit lines."
  },
  {
    icon: "👥",
    title: "Flexible Management",
    description: "Enjoy flexible management structure without complex corporate formalities."
  },
  {
    icon: "🏢",
    title: "Business Address",
    description: "Use our registered agent service for a professional business address."
  }
];

export default function LLCPage() {
  return (
    <ErrorBoundary>
      <div className="llc-page">
        <QRNavbar />
        
        {/* Hero Section */}
        <div className="llc-hero">
          <div className="container">
            <div className="llc-hero-content">
              <h1>Start Your LLC Today</h1>
              <p>Professional LLC formation services for all 50 US states. Get your business started with expert guidance, complete documentation, and ongoing support.</p>
              <div className="llc-hero-stats">
                <div className="hero-stat">
                  <span className="stat-number">100+</span>
                  <span className="stat-label">LLCs Formed</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">50</span>
                  <span className="stat-label">States Covered</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">99%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
              <div className="hero-cta">
                <Link href="#packages" className="primary-btn">Compare Packages</Link>
                <Link href="#state-fees" className="secondary-btn">View State Fees</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="llc-benefits">
          <div className="container">
            <div className="section-header">
              <h2>Why Form an LLC?</h2>
              <p>Discover the key advantages of forming a Limited Liability Company for your business</p>
            </div>
            <div className="benefits-grid">
              {benefits.map((benefit, index) => (
                <div className="benefit-card" key={index}>
                  <div className="benefit-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Packages Section */}
        <div className="llc-packages" id="packages">
          <div className="container">
            <div className="section-header">
              <h2>Choose Your LLC Package</h2>
              <p>Select the perfect package for your business needs. All packages include state filing fees.</p>
            </div>
            <div className="packages-grid">
              {packages.map((pkg, index) => (
                <div className={`package-card ${pkg.recommended ? 'recommended' : ''}`} key={index}>
                  {pkg.popular && <div className="popular-badge">Most Popular</div>}
                  <div className="package-header">
                    <h3>{pkg.name}</h3>
                    <div className="package-price">
                      <span className="current-price">{pkg.price}</span>
                      <span className="original-price">{pkg.originalPrice}</span>
                    </div>
                  </div>
                  <ul className="package-features">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="check-icon">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/llc/order" className={`package-btn ${pkg.recommended ? 'btn-primary' : 'btn-secondary'}`}>
                    {pkg.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* State Fees Section */}
        <div className="llc-state-fees" id="state-fees">
          <div className="container">
            <div className="section-header">
              <h2>State Filing Fees</h2>
              <p>Compare filing fees and processing times across different states</p>
            </div>
            <div className="state-fees-wrapper">
              <div className="popular-states">
                <h3>Popular States</h3>
                <div className="states-grid">
                  {stateFees.filter(state => state.popular).map((state, index) => (
                    <div className="state-card" key={index}>
                      <h4>{state.state}</h4>
                      <div className="state-fee">{state.fee}</div>
                      <div className="state-processing">{state.processing}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="all-states">
                <h3>All States</h3>
                <div className="states-table">
                  <div className="table-header">
                    <span>State</span>
                    <span>Filing Fee</span>
                    <span>Processing Time</span>
                  </div>
                  {stateFees.map((state, index) => (
                    <div className="table-row" key={index}>
                      <span className="state-name">{state.state}</span>
                      <span className="state-fee">{state.fee}</span>
                      <span className="state-processing">{state.processing}</span>
                    </div>
                  ))}
                </div>
                <div className="view-all-states">
                  <Link href="/llc/states" className="secondary-btn">View All 50 States</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="llc-process">
          <div className="container">
            <div className="section-header">
              <h2>How It Works - 4 Simple Steps</h2>
              <p>From start to finish, we make LLC formation effortless. Here's exactly what happens when you work with us.</p>
            </div>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <h3>📋 Pick Your Perfect Package</h3>
                <p>Browse our three comprehensive packages and choose the one that matches your business goals. Whether you're just starting out or need premium features, we've got you covered.</p>
                <div className="step-highlight">⏱️ Takes 2 minutes</div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <h3>✍️ Share Your Business Details</h3>
                <p>Complete our user-friendly form with your business name, address, and owner information. Our guided questionnaire ensures we have everything needed for filing.</p>
                <div className="step-highlight">⏱️ Takes 10-15 minutes</div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <h3>🚀 We Handle Everything</h3>
                <p>Our LLC specialists review your information, prepare all required documents, and file with your chosen state. You'll receive updates throughout the entire process.</p>
                <div className="step-highlight">⏱️ 1-3 weeks processing</div>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <h3>🎉 Your LLC is Ready!</h3>
                <p>Receive your complete LLC package including Articles of Organization, EIN, Operating Agreement, and formation certificate. Start running your business immediately!</p>
                <div className="step-highlight">✅ Business officially formed</div>
              </div>
            </div>
            <div className="process-guarantee">
              <div className="guarantee-badge">
                <span className="guarantee-icon">🛡️</span>
                <div className="guarantee-text">
                  <h4>100% Satisfaction Guarantee</h4>
                  <p>If we can't form your LLC, you get your money back. No questions asked.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="llc-faq">
          <div className="container">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
              <p>Get answers to common questions about LLC formation</p>
            </div>
            <div className="faq-grid">
              <div className="faq-item">
                <h4>How long does it take to form an LLC?</h4>
                <p>Processing times vary by state, typically ranging from 1-3 weeks for standard filing. Expedited options are available for faster processing.</p>
              </div>
              <div className="faq-item">
                <h4>Do I need a registered agent?</h4>
                <p>Yes, all LLCs must have a registered agent in the state of formation. We provide registered agent service with all our packages.</p>
              </div>
              <div className="faq-item">
                <h4>What's the best state to form my LLC?</h4>
                <p>The best state depends on your business type and goals. Delaware, Wyoming, and Nevada are popular for their business-friendly laws.</p>
              </div>
              <div className="faq-item">
                <h4>Can I form an LLC if I'm not a US citizen?</h4>
                <p>Yes, non-US citizens can form and own LLCs in the United States. There are no citizenship or residency requirements.</p>
              </div>
              <div className="faq-item">
                <h4>What documents will I receive?</h4>
                <p>You'll receive your Articles of Organization, Operating Agreement, EIN confirmation, and other formation documents.</p>
              </div>
              <div className="faq-item">
                <h4>Do you provide ongoing compliance services?</h4>
                <p>Yes, we offer annual report filing, registered agent services, and compliance reminders to keep your LLC in good standing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="llc-cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your LLC?</h2>
              <p>Join thousands of entrepreneurs who've successfully formed their LLCs with our expert guidance.</p>
              <div className="cta-buttons">
                <Link href="/llc/order" className="primary-btn cta-button">Start My LLC Now</Link>
                <Link href="/contact" className="secondary-btn cta-button">Speak with Expert</Link>
              </div>
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
