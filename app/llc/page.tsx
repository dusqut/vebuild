'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, useRef } from 'react';
import ErrorBoundary from '../../components/ErrorBoundary';
import QRNavbar from '../../components/QRNavbar';
import QRFooter from '../../components/QRFooter';
import Image from 'next/image';
import Link from 'next/link';
import './llc-styles.css';

// Package data
const packages = [
  {
    name: "Starter",
    price: "$119",
    originalPrice: "$267",
    popular: false,
    features: [
      "Domestic LLC Formation in Missouri",
      "Articles of Organization filing",
      "Registered Agent (1st year FREE, then $95/year)",
      "Basic Operating Agreement template",
      "Business formation guide",
      "Email support",
      "No Renewal fees"
    ],
    cta: "Get Started",
    recommended: false
  },
  {
    name: "Professional",
    price: "$139",
    originalPrice: "$349",
    popular: true,
    features: [
      "Everything in Starter package",
      "Federal EIN number",
      "BOI (Beneficial Ownership Information) filing",
      "Expedited filing (2-3 business days)",
      "Customized Operating Agreement",
      "Business bank account setup assistance",
      "Stripe Integration",
      "Business license research report",
      "Compliance calendar"
    ],
    cta: "Most Popular",
    recommended: true
  },
  {
    name: "Premium",
    price: "$477",
    originalPrice: "$799",
    popular: false,
    features: [
      "Everything in Professional package",
      "Basic website creation by VeBuild",
      ".com domain registration (1 year FREE, then $13/year)",
      "Same-day filing (where available)",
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
  { state: "Missouri", fee: "$50", processing: "1-2 weeks", popular: true, available: true },
  { state: "Delaware", fee: "$90", processing: "1-2 weeks", popular: true, available: false },
  { state: "Wyoming", fee: "$100", processing: "1-2 weeks", popular: true, available: false },
  { state: "Nevada", fee: "$75", processing: "1-2 weeks", popular: true, available: false },
  { state: "Florida", fee: "$125", processing: "1-2 weeks", popular: true, available: false },
  { state: "Texas", fee: "$300", processing: "2-3 weeks", popular: true, available: false },
  { state: "New Mexico", fee: "$52", processing: "2-3 weeks", popular: false, available: false },
  { state: "California", fee: "$70", processing: "2-3 weeks", popular: true, available: false },
  { state: "New York", fee: "$200", processing: "2-3 weeks", popular: false, available: false },
  { state: "Illinois", fee: "$150", processing: "2-3 weeks", popular: false, available: false },
  { state: "Georgia", fee: "$100", processing: "1-2 weeks", popular: false, available: false },
  { state: "North Carolina", fee: "$125", processing: "2-3 weeks", popular: false, available: false },
  { state: "Colorado", fee: "$50", processing: "1-2 weeks", popular: false, available: false },
  { state: "Arizona", fee: "$50", processing: "1-2 weeks", popular: false, available: false },
  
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
  const [selectedState, setSelectedState] = useState(stateFees[0]); // Default to Missouri
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="llc-page">
        <QRNavbar />
        
        {/* Hero Section */}
        <div className="llc-hero">
          <div className="container">
            <div className="llc-hero-content">
              <h1>Start Your Missouri LLC as a non-US resident</h1>
              <p>Professional LLC formation services for Missouri. Get your business started with expert guidance, complete documentation, and ongoing support in the Show-Me State.</p>
              <div className="llc-hero-stats">
                <div className="hero-stat">
                  <span className="stat-number">100+</span>
                  <span className="stat-label">LLCs Formed</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">$50</span>
                  <span className="stat-label">State Filing Fee</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
              <div className="hero-cta">
                <Link href="#packages" className="primary-btn">Compare Packages</Link>
                <Link href="#missouri-benefits" className="secondary-btn">Why Missouri?</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="llc-benefits" id="missouri-benefits">
          <div className="container">
            <div className="section-header">
              <h2>Why Form an LLC in Missouri?</h2>
              <p>Discover the key advantages of forming a Limited Liability Company in the Show-Me State</p>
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
            
            {/* Missouri Specific Benefits */}
            <div className="missouri-specific-benefits">
              <div className="section-header">
                <p>~</p>
                <h2>Exclusive Missouri LLC Advantages</h2>
                <p>Why Missouri stands out as the premier choice for LLC formation</p>
              </div>
              
              <div className="benefits-grid">
                <div className="benefit-card featured">
                  <div className="benefit-icon">🚫💸</div>
                  <h3>No Annual Renewal Fees</h3>
                  <p>Unlike many states that charge hundreds in annual fees, Missouri LLCs have <strong>zero ongoing state requirements</strong>. Save $100-$500+ annually with no mandatory reports or renewal fees.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">💰</div>
                  <h3>Lowest Filing Fee</h3>
                  <p>$50 state filing fee (First time Only) - significantly lower than most states that charge $100-$500 for LLC formation.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">🏛️</div>
                  <h3>Business-Friendly Laws</h3>
                  <p>Streamlined formation process with protective laws and minimal bureaucratic requirements for your business.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">📍</div>
                  <h3>Strategic Central Location</h3>
                  <p>Prime geographic position serving Midwest markets with excellent logistics and infrastructure access.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">⚡</div>
                  <h3>Fast Processing</h3>
                  <p>Efficient 1-2 week processing by Missouri Secretary of State with expedited options available when needed.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">🔒</div>
                  <h3>Strong Asset Protection</h3>
                  <p>Robust legal protections for personal assets with well-established case law and proven precedents.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">📈</div>
                  <h3>No Publication Required</h3>
                  <p>Save thousands compared to states like New York that require expensive newspaper publication requirements.</p>
                </div>
                <div className="benefit-card">
                  <div className="benefit-icon">🎯</div>
                  <h3>Minimal Compliance</h3>
                  <p>Simple ongoing requirements with no complex annual filings or mandatory state reporting obligations.</p>
                </div>
              </div>
            
            </div>
          </div>
        </div>

        {/* Packages Section */}
        <div className="llc-packages" id="packages">
          <div className="container">
            <div className="section-header">
              <h2>Choose Your Missouri LLC Package</h2>
              <p>Select the perfect package for your business needs. All packages include Missouri state filing fees.</p>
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
                        {feature.replace('in your chosen state', 'in Missouri')}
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
              <h2>Missouri Filing Fees & Other States</h2>
              <p>Currently offering LLC services in Missouri. Other states coming soon!</p>
            </div>
            <div className="state-fees-wrapper">
              <div className="coming-soon-states">
                <h3>Coming Soon - Other States</h3>
                <div className="states-grid">
                  {stateFees.filter(state => !state.available).slice(0, 5).map((state, index) => (
                    <div className="state-card coming-soon" key={index}>
                      <h4>{state.state}</h4>
                      <div className="state-fee">{state.fee}</div>
                      <div className="state-processing">{state.processing}</div>
                      <div className="availability-badge coming-soon">Coming Soon</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="all-states">
                <h3>State Comparison Tool</h3>
                <div className="state-comparison-dropdown">
                  <div className="dropdown-container" ref={dropdownRef}>
                    <button 
                      className={`dropdown-toggle ${isDropdownOpen ? 'open' : ''}`}
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      type="button"
                    >
                      <span className="selected-state">
                        <span className="state-name">{selectedState.state}</span>
                        <span className={`state-status ${selectedState.available ? 'available' : 'coming-soon'}`}>
                          {selectedState.available ? '✓ Available' : 'Coming Soon'}
                        </span>
                      </span>
                      <span className={`dropdown-arrow ${isDropdownOpen ? 'up' : 'down'}`}>
                        {isDropdownOpen ? '▲' : '▼'}
                      </span>
                    </button>
                    
                    {isDropdownOpen && (
                      <div className="dropdown-menu">
                        {stateFees.map((state, index) => (
                          <button
                            key={index}
                            className={`dropdown-item ${selectedState.state === state.state ? 'selected' : ''} ${state.available ? 'available' : 'coming-soon'}`}
                            onClick={() => {
                              setSelectedState(state);
                              setIsDropdownOpen(false);
                            }}
                            type="button"
                          >
                            <span className="state-name">{state.state}</span>
                            <span className={`state-status ${state.available ? 'available' : 'coming-soon'}`}>
                              {state.available ? '✓ Available' : 'Coming Soon'}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="selected-state-details">
                    <div className="state-detail-card">
                      <h4>{selectedState.state} LLC Formation</h4>
                      <div className="detail-grid">
                        <div className="detail-item">
                          <span className="detail-label">State Filing Fee</span>
                          <span className="detail-value fee">{selectedState.fee}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Processing Time</span>
                          <span className="detail-value">{selectedState.processing}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Availability</span>
                          <span className={`detail-value status ${selectedState.available ? 'available' : 'coming-soon'}`}>
                            {selectedState.available ? '✓ Available Now' : '🔄 Coming Soon'}
                          </span>
                        </div>
                        {selectedState.popular && (
                          <div className="detail-item">
                            <span className="detail-label">Status</span>
                            <span className="detail-value popular">⭐ Popular Choice</span>
                          </div>
                        )}
                      </div>
                      
                      {selectedState.available ? (
                        <div className="state-action">
                          <Link href="/llc/order" className="primary-btn">
                            Start {selectedState.state} LLC
                          </Link>
                        </div>
                      ) : (
                        <div className="state-action">
                          <Link href="/contact" className="secondary-btn">
                            Join Waitlist for {selectedState.state}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="expansion-note">
                  <p>📧 Want to be notified when other states become available? <Link href="/contact">Contact us</Link> to join our waitlist!</p>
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
              <p>From start to finish, we make Missouri LLC formation effortless. Here's exactly what happens when you work with us.</p>
            </div>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <h3>📋 Pick Your Perfect Package</h3>
                <p>Browse our three comprehensive packages designed specifically for Missouri LLC formation. Whether you're just starting out or need premium features, we've got you covered.</p>
                <div className="step-highlight">⏱️ Takes 2 minutes</div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <h3>✍️ Share Your Business Details</h3>
                <p>Complete our user-friendly form with your business name, Missouri address, and owner information. Our guided questionnaire ensures we have everything needed for Missouri filing.</p>
                <div className="step-highlight">⏱️ Takes 10-15 minutes</div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <h3>🚀 We Handle Everything</h3>
                <p>Our LLC specialists review your information, prepare all required documents, and file with the Missouri Secretary of State. You'll receive updates throughout the entire process.</p>
                <div className="step-highlight">⏱️ 1-2 weeks processing</div>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <h3>🎉 Your Missouri LLC is Ready!</h3>
                <p>Receive your complete LLC package including Missouri Articles of Organization, EIN, Operating Agreement, and formation certificate. Start running your business immediately!</p>
                <div className="step-highlight">✅ Business officially formed</div>
              </div>
            </div>
            <div className="process-guarantee">
              <div className="guarantee-badge">
                <span className="guarantee-icon">🛡️</span>
                <div className="guarantee-text">
                  <h4>100% Satisfaction Guarantee</h4>
                  <p>If we can't form your Missouri LLC, you get your money back. No questions asked.</p>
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
              <p>Get answers to common questions about Missouri LLC formation</p>
            </div>
            <div className="faq-grid">
              <div className="faq-item">
                <h4>How long does it take to form a Missouri LLC?</h4>
                <p>Processing times in Missouri typically range from 1-2 weeks for standard filing. Expedited options are available for faster processing.</p>
              </div>
              <div className="faq-item">
                <h4>Do I need a registered agent in Missouri?</h4>
                <p>Yes, all Missouri LLCs must have a registered agent in the state. We provide registered agent service with all our packages.</p>
              </div>
              <div className="faq-item">
                <h4>Why should I choose Missouri for my LLC?</h4>
                <p>Missouri offers a low $50 filing fee, business-friendly laws, central location, and fast processing times - making it an excellent choice for entrepreneurs.</p>
              </div>
              <div className="faq-item">
                <h4>Can I form a Missouri LLC if I'm not a Missouri resident?</h4>
                <p>Yes, you don't need to be a Missouri resident to form a Missouri LLC. However, you'll need a Missouri registered agent.</p>
              </div>
              <div className="faq-item">
                <h4>What documents will I receive for my Missouri LLC?</h4>
                <p>You'll receive your Missouri Articles of Organization, Operating Agreement, EIN confirmation, and other formation documents.</p>
              </div>
              <div className="faq-item">
                <h4>Do you provide ongoing compliance services for Missouri LLCs?</h4>
                <p>Yes, we offer annual report filing, registered agent services, and compliance reminders to keep your Missouri LLC in good standing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="llc-cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your Missouri LLC?</h2>
              <p>Join entrepreneurs who've successfully formed their Missouri LLCs with our expert guidance and affordable $50 state filing fee.</p>
              <div className="cta-buttons">
                <Link href="/llc/order" className="primary-btn cta-button">Start My Missouri LLC Now</Link>
                <Link href="/contact" className="secondary-btn cta-button">Speak with Expert</Link>
              </div>
              <div className="expansion-notice">
                <p><strong>Expanding Soon:</strong> Looking for LLC services in other states? <Link href="/contact">Contact us</Link> to be notified when additional states become available!</p>
              </div>
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
