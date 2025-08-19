'use client';

import ErrorBoundary from '../../../components/ErrorBoundary';
import QRNavbar from '../../../components/QRNavbar';
import QRFooter from '../../../components/QRFooter';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import '../llc-styles.css';

interface FormData {
  businessName: string;
  state: string;
  businessType: string;
  package: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  services: string[];
}

// State-specific pricing
const statePricing = {
  MO: {
    starter: 124,
    professional: 139,
    premium: 477
  },
  NM: {
    starter: 126,
    professional: 141,
    premium: 479
  }
};

export default function LLCOrderPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    state: 'MO',
    businessType: '',
    package: 'professional',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    services: []
  });

  // Get pricing for selected state
  const getPrice = (packageType: keyof typeof statePricing.MO): number => {
    const stateCode = formData.state as keyof typeof statePricing;
    return statePricing[stateCode]?.[packageType] || statePricing.MO[packageType];
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, value]
        : prev.services.filter(service => service !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Store form data in localStorage to pass to payment page
    localStorage.setItem('llcOrderData', JSON.stringify(formData));
    
    // Navigate to LLC-specific payment page
    router.push('/llc/payment');
  };
  return (
    <ErrorBoundary>
      <div className="llc-order-page">
        <QRNavbar />
        
        <div className="order-hero">
          <div className="container">
            <h1>Order Your Missouri LLC Formation</h1>
            <p>Complete the form below to start your Missouri LLC formation process</p>
          </div>
        </div>

        <div className="order-content">
          <div className="container">
            <div className="order-form-wrapper">
              <div className="order-form">
                <h2>Get Started</h2>
                <p>We'll contact you within 24 hours to begin your LLC formation process.</p>
                
                <form className="llc-order-form" onSubmit={handleSubmit}>
                  <div className="form-section">
                    <h3>Business Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="businessName">Desired Business Name</label>
                        <input 
                          type="text" 
                          id="businessName" 
                          name="businessName" 
                          value={formData.businessName}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="state">State of Formation</label>
                        <select 
                          id="state" 
                          name="state" 
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select State</option>
                          <option value="MO">Missouri (Available Now)</option>
                          <option value="NM">New Mexico (Available Now)</option>
                          <optgroup label="Coming Soon">
                            <option value="DE" disabled>Delaware - Coming Soon</option>
                            <option value="WY" disabled>Wyoming - Coming Soon</option>
                            <option value="NV" disabled>Nevada - Coming Soon</option>
                            <option value="FL" disabled>Florida - Coming Soon</option>
                            <option value="CA" disabled>California - Coming Soon</option>
                            <option value="NY" disabled>New York - Coming Soon</option>
                            <option value="IL" disabled>Illinois - Coming Soon</option>
                            <option value="GA" disabled>Georgia - Coming Soon</option>
                            <option value="NC" disabled>North Carolina - Coming Soon</option>
                          </optgroup>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="businessType">Type of Business</label>
                      <select 
                        id="businessType" 
                        name="businessType" 
                        value={formData.businessType}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Business Type</option>
                        <option value="consulting">Consulting</option>
                        <option value="retail">Retail</option>
                        <option value="technology">Technology</option>
                        <option value="real-estate">Real Estate</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Package Selection</h3>
                    <div className="package-options">
                      <label className="package-option">
                        <input 
                          type="radio" 
                          name="package" 
                          value="starter" 
                          checked={formData.package === 'starter'}
                          onChange={handleInputChange}
                        />
                        <div className="package-option-content">
                          <h4>Starter Package - ${getPrice('starter')}</h4>
                          <p>Basic LLC formation with essential documents</p>
                        </div>
                      </label>
                      
                      <label className="package-option recommended">
                        <input 
                          type="radio" 
                          name="package" 
                          value="professional" 
                          checked={formData.package === 'professional'}
                          onChange={handleInputChange}
                        />
                        <div className="package-option-content">
                          <h4>Professional Package - ${getPrice('professional')}</h4>
                          <p>Most popular - includes Federal EIN, BOI filing, expedited filing and custom operating agreement</p>
                          <span className="recommended-badge">Recommended</span>
                        </div>
                      </label>
                      
                      <label className="package-option">
                        <input 
                          type="radio" 
                          name="package" 
                          value="premium" 
                          checked={formData.package === 'premium'}
                          onChange={handleInputChange}
                        />
                        <div className="package-option-content">
                          <h4>Premium Package - ${getPrice('premium')}</h4>
                          <p>Complete package with basic website + .com domain (1 year) and tax consultation</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Contact Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input 
                          type="text" 
                          id="firstName" 
                          name="firstName" 
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input 
                          type="text" 
                          id="lastName" 
                          name="lastName" 
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone" 
                          value={formData.phone}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Additional Services</h3>
                    <div className="checkbox-group">
                      
                      <label className="checkbox-option">
                        <input 
                          type="checkbox" 
                          name="services" 
                          value="banking" 
                          checked={formData.services.includes('banking')}
                          onChange={handleCheckboxChange}
                        />
                        <span className="checkmark"></span>
                        Business Banking Setup (+$20)
                      </label>
                      
                      <label className="checkbox-option">
                        <input 
                          type="checkbox" 
                          name="services" 
                          value="trademark" 
                          checked={formData.services.includes('trademark')}
                          onChange={handleCheckboxChange}
                        />
                        <span className="checkmark"></span>
                        Trademark Search (+$100)
                      </label>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="submit-btn">
                      Start LLC Formation
                    </button>
                    <p className="form-disclaimer">
                      By submitting this form, you agree to our Terms of Service and Privacy Policy. 
                      We'll contact you within 24 hours to confirm your order and begin the formation process.
                    </p>
                  </div>
                </form>
              </div>

              <div className="order-summary">
                <div className="summary-card">
                  <h3>Why Choose VeBuild?</h3>
                  <ul className="benefits-list">
                    <li>✓ 10+ LLCs Successfully Formed</li>
                    <li>✓ Expert Legal Review</li>
                    <li>✓ 100% State Approval Rate</li>
                    <li>✓ Lifetime Customer Support</li>
                    <li>✓ Money-Back Guarantee</li>
                    <li>✓ Fast Processing Times</li>
                  </ul>
                </div>

                <div className="summary-card">
                  <h3>What's Included</h3>
                  <ul className="included-list">
                    <li>Articles of Organization Filing</li>
                    <li>Registered Agent Service (1 year)</li>
                    <li>Operating Agreement</li>
                    <li>Federal EIN Application (Professional & Premium)</li>
                    <li>BOI Filing (Professional & Premium)</li>
                    <li>Basic Website + .com Domain (Premium only)</li>
                    <li>Compliance Calendar</li>
                    <li>Ongoing Support</li>
                  </ul>
                </div>

                <div className="summary-card">
                  <h3>Need Help?</h3>
                  <p>Our business formation experts are here to help you every step of the way.</p>
                  <Link href="/llc/contact" className="help-btn">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="after-order-section">
          <div className="container">
            <h3>
              <span>📋</span>
              What will happen after you place your order?
            </h3>
            <p>
              Once you submit your order and complete payment, you'll receive regular updates about your LLC formation progress via <span className="contact-highlight">reg@vebuild.com</span>. We'll keep you informed every step of the way:
            </p>
            <ul>
              <li><strong>Immediate confirmation:</strong> Order receipt and acknowledgment</li>
              <li><strong>Document preparation:</strong> We'll prepare your LLC formation documents</li>
              <li><strong>State filing:</strong> Updates on submission to Missouri Secretary of State</li>
              <li><strong>Processing updates:</strong> Real-time status of your application</li>
              <li><strong>Document delivery:</strong> Your complete LLC package upon approval</li>
              <li><strong>Ongoing support:</strong> Continued assistance even after delivery</li>
            </ul>
            <p>
              Our team at <span className="contact-highlight">reg@vebuild.com</span> will be your dedicated point of contact throughout the entire process and beyond.
            </p>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
