import ErrorBoundary from '../../../components/ErrorBoundary';
import QRNavbar from '../../../components/QRNavbar';
import QRFooter from '../../../components/QRFooter';
import Link from 'next/link';

export default function LLCOrderPage() {
  return (
    <ErrorBoundary>
      <div className="llc-order-page">
        <QRNavbar />
        
        <div className="order-hero">
          <div className="container">
            <h1>Order Your LLC Formation</h1>
            <p>Complete the form below to start your LLC formation process</p>
          </div>
        </div>

        <div className="order-content">
          <div className="container">
            <div className="order-form-wrapper">
              <div className="order-form">
                <h2>Get Started</h2>
                <p>We'll contact you within 24 hours to begin your LLC formation process.</p>
                
                <form className="llc-order-form">
                  <div className="form-section">
                    <h3>Business Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="businessName">Desired Business Name</label>
                        <input type="text" id="businessName" name="businessName" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="state">State of Formation</label>
                        <select id="state" name="state" required>
                          <option value="">Select State</option>
                          <option value="DE">Delaware</option>
                          <option value="WY">Wyoming</option>
                          <option value="NV">Nevada</option>
                          <option value="FL">Florida</option>
                          <option value="TX">Texas</option>
                          <option value="CA">California</option>
                          <option value="NY">New York</option>
                          <option value="IL">Illinois</option>
                          <option value="GA">Georgia</option>
                          <option value="NC">North Carolina</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="businessType">Type of Business</label>
                      <select id="businessType" name="businessType" required>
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
                        <input type="radio" name="package" value="starter" />
                        <div className="package-option-content">
                          <h4>Starter Package - $199</h4>
                          <p>Basic LLC formation with essential documents</p>
                        </div>
                      </label>
                      
                      <label className="package-option recommended">
                        <input type="radio" name="package" value="professional" defaultChecked />
                        <div className="package-option-content">
                          <h4>Professional Package - $299</h4>
                          <p>Most popular - includes expedited filing and custom operating agreement</p>
                          <span className="recommended-badge">Recommended</span>
                        </div>
                      </label>
                      
                      <label className="package-option">
                        <input type="radio" name="package" value="premium" />
                        <div className="package-option-content">
                          <h4>Premium Package - $399</h4>
                          <p>Complete package with same-day filing and tax consultation</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Contact Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" required />
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" name="email" required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" required />
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Additional Services</h3>
                    <div className="checkbox-group">
                      <label className="checkbox-option">
                        <input type="checkbox" name="services" value="ein" />
                        <span className="checkmark"></span>
                        Federal EIN Number (+$75)
                      </label>
                      
                      <label className="checkbox-option">
                        <input type="checkbox" name="services" value="banking" />
                        <span className="checkmark"></span>
                        Business Banking Setup (+$50)
                      </label>
                      
                      <label className="checkbox-option">
                        <input type="checkbox" name="services" value="trademark" />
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
                    <li>✓ 10,000+ LLCs Successfully Formed</li>
                    <li>✓ Expert Legal Review</li>
                    <li>✓ 99% State Approval Rate</li>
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
                    <li>EIN Application</li>
                    <li>Compliance Calendar</li>
                    <li>Ongoing Support</li>
                  </ul>
                </div>

                <div className="summary-card">
                  <h3>Need Help?</h3>
                  <p>Our business formation experts are here to help you every step of the way.</p>
                  <Link href="/contact" className="help-btn">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
