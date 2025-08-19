'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, useRef } from 'react';
import ErrorBoundary from '../../components/ErrorBoundary';
import QRNavbar from '../../components/QRNavbar';
import QRFooter from '../../components/QRFooter';
import Image from 'next/image';
import Link from 'next/link';
import './llc-styles.css';

// State-specific package data
const statePackages = {
  "Missouri": [
    {
      name: "Starter",
      price: "$119",
      originalPrice: "$267",
      popular: false,
      features: [
        "Domestic LLC Formation in Missouri",
        "Articles of Organization filing",
        "Registered Agent (1st year FREE, then $65/year)",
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
  ],
  "New Mexico": [
    {
      name: "Starter",
      price: "$121",
      originalPrice: "$269",
      popular: false,
      features: [
        "Domestic LLC Formation in New Mexico",
        "Articles of Organization filing",
        "Registered Agent (1st year FREE, then $65/year)",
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
      price: "$141",
      originalPrice: "$351",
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
      price: "$479",
      originalPrice: "$801",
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
  ]
};

// State fees data
const stateFees = [
  { state: "Missouri", fee: "$50", processing: "1-2 weeks", popular: true, available: true },
  { state: "New Mexico", fee: "$52", processing: "2-3 weeks", popular: true, available: true },
  { state: "Delaware", fee: "$90", processing: "1-2 weeks", popular: true, available: false },
  { state: "Wyoming", fee: "$100", processing: "1-2 weeks", popular: true, available: false },
  { state: "Nevada", fee: "$75", processing: "1-2 weeks", popular: true, available: false },
  { state: "Florida", fee: "$125", processing: "1-2 weeks", popular: true, available: false },
  { state: "Texas", fee: "$300", processing: "2-3 weeks", popular: true, available: false },
  { state: "California", fee: "$70", processing: "2-3 weeks", popular: true, available: false },
  { state: "New York", fee: "$200", processing: "2-3 weeks", popular: false, available: false },
  { state: "Illinois", fee: "$150", processing: "2-3 weeks", popular: false, available: false }
];

// State-specific information
const stateInfo = {
  "Missouri": {
    nickname: "Show-Me State",
    filingFee: "$50",
    processing: "1-2 weeks",
    benefits: [
      {
        icon: "💰",
        title: "Low State Filing Fee",
        description: "Only $50 state filing fee - one of the lowest in the nation"
      },
      {
        icon: "⚡",
        title: "Fast Processing",
        description: "Quick 1-2 week processing time for standard filings"
      },
      {
        icon: "🏢",
        title: "Business-Friendly Environment",
        description: "Pro-business policies and supportive regulatory framework"
      },
      {
        icon: "📋",
        title: "Minimal Compliance",
        description: "No annual filing requirements, just biennial reports"
      }
    ],
    exclusiveBenefits: [
      {
        title: "No Publication Requirements",
        description: "Unlike New York, Missouri doesn't require expensive newspaper publication of your LLC formation."
      },
      {
        title: "Low-Cost Operations",
        description: "Missouri offers one of the most cost-effective environments for LLC operations with minimal fees."
      },
      {
        title: "Central Location Benefits",
        description: "Strategic location in the heart of America provides excellent logistics and market access."
      }
    ]
  },
  "New Mexico": {
    nickname: "Land of Enchantment",
    filingFee: "$52",
    processing: "2-3 weeks",
    benefits: [
      {
        icon: "🔒",
        title: "Enhanced Privacy Protection",
        description: "Strong privacy laws protect LLC member information"
      },
      {
        icon: "💸",
        title: "No Franchise Tax",
        description: "No state franchise tax or annual fees required"
      },
      {
        icon: "🌎",
        title: "International Business Hub",
        description: "Gateway to Latin American markets with bilingual advantages"
      },
      {
        icon: "⏰",
        title: "Flexible Operations",
        description: "Liberal LLC laws with maximum operational flexibility"
      }
    ],
    exclusiveBenefits: [
      {
        title: "Member Privacy Protection",
        description: "New Mexico offers some of the strongest privacy protections in the US, keeping member names confidential."
      },
      {
        title: "No Annual Reports",
        description: "Unlike many states, New Mexico requires no annual reports or ongoing state filings."
      },
      {
        title: "Tax-Friendly Environment",
        description: "No franchise tax and favorable tax structure for businesses of all sizes."
      }
    ]
  }
};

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
    icon: "🎯",
    title: "Professional Credibility",
    description: "Establish credibility with customers, vendors, and financial institutions."
  },
  {
    icon: "📈",
    title: "Business Growth",
    description: "Structure your business for future growth and investment opportunities."
  },
  {
    icon: "⚖️",
    title: "Legal Protection",
    description: "Separate your personal and business legal responsibilities."
  },
  {
    icon: "🔒",
    title: "Privacy Protection",
    description: "Keep your business affairs private and protect sensitive information."
  }
];

export default function LLCPage() {
  const [selectedState, setSelectedState] = useState("Missouri");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get available states for selection
  const availableStates = stateFees.filter(state => state.available);
  const currentStateData = stateInfo[selectedState as keyof typeof stateInfo];
  const currentStateFee = stateFees.find(state => state.state === selectedState);
  const currentPackages = statePackages[selectedState as keyof typeof statePackages];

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
        
        {/* State Selector */}
        <div className="state-selector-section">
          <div className="container">
            <div className="state-selector-wrapper">
              <h3>Choose Your State for LLC Formation</h3>
              <div className="state-dropdown" ref={dropdownRef}>
                <button 
                  className="state-dropdown-btn"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <span className="selected-state">
                    <span className="state-flag">🏛️</span>
                    {selectedState}
                    <span className="state-fee">({currentStateFee?.fee})</span>
                  </span>
                  <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>▼</span>
                </button>
                
                {isDropdownOpen && (
                  <div className="state-dropdown-menu">
                    {availableStates.map((state) => (
                      <button
                        key={state.state}
                        className={`state-option ${selectedState === state.state ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedState(state.state);
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span className="state-name">{state.state}</span>
                        <span className="state-details">
                          <span className="state-fee">{state.fee}</span>
                          <span className="state-processing">{state.processing}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Hero Section */}
        <div className="llc-hero">
          <div className="container">
            <div className="llc-hero-content">
              <h1>Start Your {selectedState} LLC as a non-US resident</h1>
              <p>Professional LLC formation services for {selectedState}. Get your business started with expert guidance, complete documentation, and ongoing support in the {currentStateData?.nickname}.</p>
              <div className="llc-hero-stats">
                <div className="hero-stat">
                  <span className="stat-number">10+</span>
                  <span className="stat-label">LLCs Formed</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">{currentStateFee?.fee}</span>
                  <span className="stat-label">State Filing Fee</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
              <div className="hero-cta">
                <Link href="#packages" className="primary-btn">Compare Packages</Link>
                <Link href="#state-benefits" className="secondary-btn">Why {selectedState}?</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="llc-benefits" id="state-benefits">
          <div className="container">
            <div className="section-header">
              <h2>Why Form an LLC in {selectedState}?</h2>
              <p>Discover the key advantages of forming a Limited Liability Company in the {currentStateData?.nickname}</p>
            </div>
            <div className="benefits-grid">
              {currentStateData?.benefits.map((benefit, index) => (
                <div className="benefit-card" key={index}>
                  <div className="benefit-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
            
            {/* State Specific Benefits */}
            <div className="state-specific-benefits">
              <div className="section-header">
                <p>~</p>
                <h2>Exclusive {selectedState} LLC Advantages</h2>
                <p>Why {selectedState} stands out as a premier choice for LLC formation</p>
              </div>
              
              <div className="benefits-grid">
                {currentStateData?.exclusiveBenefits.map((benefit, index) => (
                  <div className="benefit-card featured" key={index}>
                    <div className="benefit-content">
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Packages Section */}
        <div className="llc-packages" id="packages">
          <div className="container">
            <div className="section-header">
              <h2>Choose Your {selectedState} LLC Package</h2>
              <p>Select the perfect package for your business needs. All packages include {selectedState} state filing fees.</p>
            </div>
            <div className="packages-grid">
              {currentPackages.map((pkg, index) => (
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

        {/* State Fees Comparison */}
        <div className="llc-state-fees" id="state-fees">
          <div className="container">
            <div className="section-header">
              <h2>State Filing Fees Comparison</h2>
              <p>Compare filing fees across different states. <span className="highlight">Available states</span> are shown with our formation services.</p>
            </div>
            <div className="state-fees-grid">
              {stateFees.map((state, index) => (
                <div className={`state-fee-card ${state.available ? 'available' : 'unavailable'} ${state.state === selectedState ? 'selected' : ''}`} key={index}>
                  <div className="state-fee-header">
                    <h3>{state.state}</h3>
                    {state.available && <span className="available-badge">Available</span>}
                    {state.state === selectedState && <span className="selected-badge">Selected</span>}
                  </div>
                  <div className="state-fee-content">
                    <div className="fee-amount">{state.fee}</div>
                    <div className="processing-time">{state.processing}</div>
                    {!state.available && <div className="coming-soon">Coming Soon</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="llc-process">
          <div className="container">
            <div className="section-header">
              <h2>Simple 4-Step Process</h2>
              <p>Get your {selectedState} LLC up and running in just a few easy steps</p>
            </div>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Choose Your Package</h3>
                  <p>Select the perfect LLC formation package for your business needs and budget.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Provide Information</h3>
                  <p>Fill out our simple form with your business details and preferred LLC name.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>We File Your Documents</h3>
                  <p>Our experts prepare and file your Articles of Organization with the state.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Receive Your LLC</h3>
                  <p>Get your official LLC documents and start operating your business legally.</p>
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
              <p>Get answers to common questions about {selectedState} LLC formation</p>
            </div>
            <div className="faq-grid">
              <div className="faq-item">
                <h3>How long does it take to form an LLC in {selectedState}?</h3>
                <p>Standard processing typically takes {currentStateFee?.processing}. With our expedited service, you can get your LLC formed in 2-3 business days.</p>
              </div>
              <div className="faq-item">
                <h3>Do I need to be a US citizen to form an LLC in {selectedState}?</h3>
                <p>No! {selectedState} allows non-US residents to form LLCs. You don't need to be a US citizen or have a Social Security Number.</p>
              </div>
              <div className="faq-item">
                <h3>What is a Registered Agent and do I need one?</h3>
                <p>Yes, {selectedState} requires every LLC to have a Registered Agent. We provide this service free for the first year with our packages.</p>
              </div>
              <div className="faq-item">
                <h3>What ongoing requirements does {selectedState} have for LLCs?</h3>
                <p>{selectedState === "Missouri" ? "Missouri has minimal ongoing requirements - just biennial reports to maintain good standing." : "New Mexico has very minimal ongoing requirements with no annual reports required."}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="llc-cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your {selectedState} LLC?</h2>
              <p>Join the growing network of successful entrepreneurs who formed their LLC with us.</p>
              <Link href="/llc/order" className="cta-btn">Get Started Today</Link>
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
