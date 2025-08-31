'use client';

import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { trackContactForm, trackEvent, META_EVENTS } from '../../utils/metaPixel';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
  service: '',
    message: '',
    budget: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailError, setEmailError] = useState('');
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'email' && emailError) {
      setEmailError('');
    }
  };

  const handleEmailBlur = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      setEmailError('Email is invalid');
    } else {
      setEmailError('');
    }
  };

  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
  };

  // Prefill service from query param if present (use window search to avoid SSR hook issues)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const svc = params.get('service');
      if (svc) {
        setFormData(prev => ({ ...prev, service: svc }));
      }
    } catch (e) {
      // ignore when not available
    }
  }, []);

  // Focus on the name input when the page loads
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      setEmailError('Email is invalid');
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Check if reCAPTCHA is completed
      if (!recaptchaToken) {
        throw new Error('Please complete the reCAPTCHA verification.');
      }

      console.log('Validating reCAPTCHA token...');
      const recaptchaResponse = await fetch('/api/validate-recaptcha-v2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: recaptchaToken }),
      });

      const recaptchaData = await recaptchaResponse.json();
      console.log('reCAPTCHA validation response:', recaptchaData);

      if (!recaptchaData.success) {
        throw new Error(`reCAPTCHA validation failed: ${recaptchaData.message || 'Unknown error'}`);
      }

      console.log('reCAPTCHA validation successful, sending email...');

      // EmailJS configuration
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      
      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS configuration missing');
      }
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
        budget: formData.budget,
        to_email: process.env.NEXT_PUBLIC_EMAILJS_TO_EMAIL
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      // Track successful contact form submission with Meta Pixel
      trackContactForm('Contact Form');
      
      // Track as a lead event with additional details
      trackEvent(META_EVENTS.LEAD, {
        content_name: 'Contact Form Submission',
        content_category: formData.service || 'General Inquiry',
        value: formData.budget || 'Not specified',
        currency: 'USD'
      });
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: '',
        budget: ''
      });
      setEmailError('');
      setRecaptchaToken(null);
      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <Navbar />
      
      <main className="contact-main">
        <section className="contact-hero">
          <div className="container">
            <div className="contact-hero-content">
              <h1>Let's Build Something Amazing Together</h1>
              <p>Ready to transform your digital presence? Get in touch with our expert team and let's discuss how VeBuild can bring your vision to life.</p>
            </div>
          </div>
        </section>

        <section className="contact-form-section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-form-container">
                <h2>Start Your Project</h2>
                <p>Fill out the form below and we'll get back to you within 24 hours.</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  {/* Form fields remain the same */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Musk"
                        ref={nameRef}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleEmailBlur}
                        required
                        placeholder="john@company.com"
                        autoComplete="email"
                        inputMode="email"
                        className={emailError ? 'error' : ''}
                      />
                      {emailError && (
                        <div className="error-message">
                          {emailError}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="company">Company Name</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="if available only"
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
                        placeholder="+1 (555) 123-4567"
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="service">Service Interest *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                      >
                          <option value="">Select a service</option>
                          <option value="web-development">Web Development</option>
                          <option value="ui-ux-design">UI/UX Design</option>
                          <option value="e-commerce">E-commerce Solutions</option>
                          <option value="mobile-app">Mobile App Development</option>
                          <option value="seo-optimization">SEO Optimization</option>
                          <option value="consulting">Consulting</option>
                          <option value="LLC">LLC Creation</option>
                          <option value="visit-visa">Visit Visa Processing (India only)</option>
                          <option value="digital-work">Any Digital Work ($15/hr)</option>
                          <option value="consultation&package">consultation</option> 
                          <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget">Project Budget</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                      >
                        <option value="">Select budget range</option>
                        <option value="under-250">Under $500</option>
                        <option value="250-500">$500 - $1000</option>
                        <option value="500-1000">$1,000 - $2,000</option>
                        <option value="1000-2000">$2,000 - $5,000</option>
                        <option value="2000-5000">$5,000 - $10,000</option>
                        <option value="over-5000">$10,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                    />
                  </div>

                  <div className="recaptcha-container">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfMB44rAAAAAGr1p1aQWTPGsXPudvivIKeYn4_w"}
                      onChange={handleRecaptchaChange}
                      theme="dark"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>

                  {submitStatus === 'success' && (
                    <div className="form-message success">
                      Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="form-message error">
                      Sorry, there was an error sending your message. This could be due to a network issue or reCAPTCHA validation failure. Please try again.
                    </div>
                  )}
                </form>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <h3>Get in Touch</h3>
                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="contact-icon">📧</div>
                    <div>
                      <h4>Email Us</h4>
                      <a href="mailto:projects@vebuild.com" className="contact-link">
                        <p>projects@vebuild.com</p>
                      </a>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="contact-icon">📞</div>
                    <div>
                      <h4>Call Us</h4>
                      <a href="tel:+94702047140" className="contact-link">
                        <p>+94 (70) 204-7140</p>
                      </a>
                      <p>Mon-Fri, 9AM-6PM EST</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="contact-icon">📍</div>
                    <div>
                      <h4>Visit Us</h4>
                      <p>53, Mahabage Road</p>
                      <p>Ragama, Sri Lanka 11010</p>
                    </div>
                  </div>
                </div>

                {/* Payment Section */}
                <div className="payment-section">
                  <h4>Make a Payment</h4>
                  <p>Ready to get started? Make secure payments for your project.</p>
                  <a href="/payment" className="payment-link">
                    <div className="payment-method">
                      <div className="contact-icon">💳</div>
                      <div>
                        <h4>Secure Payment Portal</h4>
                        <p>Credit Card, PayPal, Apple Pay & Crypto</p>
                        <p className="crypto-discount">💰 2% OFF with Cryptocurrency</p>
                      </div>
                      <div className="payment-arrow">→</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="contact-faq">
          <div className="container">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-grid">
              <div className="faq-item">
                <h4>How long does a typical project take?</h4>
                <p>Project timelines vary based on complexity, but most websites take 4-8 weeks from start to launch.</p>
              </div>
              <div className="faq-item">
                <h4>Do you provide ongoing support?</h4>
                <p>Yes! We offer maintenance packages and ongoing support to keep your website running smoothly.</p>
              </div>
              <div className="faq-item">
                <h4>What technologies do you use?</h4>
                <p>We use modern technologies like React, Next.js, Node.js, and more to build fast, scalable solutions.</p>
              </div>
              <div className="faq-item">
                <h4>Can you work with our existing brand?</h4>
                <p>Absolutely! We'll work with your existing brand guidelines or help develop new branding if needed.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <style jsx>{`
        .recaptcha-notice {
          font-size: 0.75rem;
          color: #888;
          text-align: center;
          margin-top: 15px;
        }
        .recaptcha-notice a {
          color: #aaa;
          text-decoration: underline;
        }
        
        .payment-section {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #333;
        }
        
        .payment-section h4 {
          color: #fff;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }
        
        .payment-section > p {
          color: #ccc;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        
        .payment-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }
        
        .payment-link .payment-method {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .payment-link:hover .payment-method {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }
        
        .payment-method .contact-icon {
          font-size: 1.5rem;
          min-width: 40px;
        }
        
        .payment-method h4 {
          color: #fff;
          margin: 0 0 0.25rem 0;
          font-size: 1rem;
        }
        
        .payment-method p {
          color: #e0e7ff;
          margin: 0;
          font-size: 0.85rem;
        }
        
        .crypto-discount {
          color: #fbbf24 !important;
          font-weight: 600;
          font-size: 0.8rem !important;
        }
        
        .payment-arrow {
          margin-left: auto;
          font-size: 1.2rem;
          color: #fff;
          transition: transform 0.3s ease;
        }
        
        .payment-link:hover .payment-arrow {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
}
