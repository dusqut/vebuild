'use client';

import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import QRNavbar from '../../../components/QRNavbar';
import QRFooter from '../../../components/QRFooter';
import Script from 'next/script';

// Declare grecaptcha for TypeScript
declare global {
  interface Window {
    grecaptcha: {
      enterprise: {
        ready: (callback: () => void) => void;
        execute: (siteKey: string, options: { action: string }) => Promise<string>;
      };
    };
  }
}

export default function LLCContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
    urgency: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailError, setEmailError] = useState('');
  const [isRecaptchaLoaded, setIsRecaptchaLoaded] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear email error when user starts typing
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
    // This function is no longer needed for enterprise reCAPTCHA
  };

  const executeRecaptcha = async (action: string): Promise<string | null> => {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && window.grecaptcha && window.grecaptcha.enterprise) {
        window.grecaptcha.enterprise.ready(async () => {
          try {
            const token = await window.grecaptcha.enterprise.execute('6Lc_9owrAAAAAMFgtDeFkHxzS2sxZs4lG0FOLXf8', { action });
            resolve(token);
          } catch (error) {
            console.error('reCAPTCHA error:', error);
            resolve(null);
          }
        });
      } else {
        resolve(null);
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if email is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      setEmailError('Email is invalid');
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Execute reCAPTCHA Enterprise
      const recaptchaToken = await executeRecaptcha('CONTACT_FORM');
      
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // EmailJS configuration from environment variables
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
        urgency: formData.urgency,
        to_email: 'reg@vebuild.com',
        subject: 'LLC Service Inquiry - ' + formData.service,
        recaptcha_token: recaptchaToken
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: '',
        urgency: ''
      });
      setEmailError('');
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/enterprise.js?render=6Lc_9owrAAAAAMFgtDeFkHxzS2sxZs4lG0FOLXf8"
        strategy="lazyOnload"
        onLoad={() => setIsRecaptchaLoaded(true)}
      />
      <div className="contact-page llc-contact-page">
      <QRNavbar />
      
      <main className="contact-main">
        {/* Hero Section */}
        <section className="contact-hero">
          <div className="container">
            <div className="contact-hero-content">
              <h1>Need Help with Your LLC Formation?</h1>
              <p>Our business formation experts are here to guide you through every step of the LLC formation process. Get personalized assistance for your business needs.</p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="contact-form-section">
          <div className="container">
            <div className="contact-grid">
              {/* Contact Form */}
              <div className="contact-form-container">
                <h2>Get Expert LLC Assistance</h2>
                <p>Fill out the form below and our LLC specialists will get back to you within 24 hours.</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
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
                        placeholder="John Doe"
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
                      <label htmlFor="company">Desired Business Name</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Your future LLC name"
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
                      <label htmlFor="service">LLC Service Needed *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="llc-formation">LLC Formation</option>
                        <option value="registered-agent">Registered Agent Service</option>
                        <option value="operating-agreement">Operating Agreement</option>
                        <option value="ein-application">EIN Application</option>
                        <option value="business-banking">Business Banking Setup</option>
                        <option value="trademark-search">Trademark Search</option>
                        <option value="compliance-support">Compliance Support</option>
                        <option value="consultation">General Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="urgency">Timeline</label>
                      <select
                        id="urgency"
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                      >
                        <option value="">Select timeline</option>
                        <option value="immediate">Immediate (1-3 days)</option>
                        <option value="urgent">Urgent (1 week)</option>
                        <option value="standard">Standard (2-3 weeks)</option>
                        <option value="flexible">Flexible (1+ months)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Additional Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      placeholder="Tell us about your business formation needs, state of formation, specific questions, or any other requirements..."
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
                      Thank you! Your LLC inquiry has been sent successfully. Our specialists will get back to you within 24 hours.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="form-message error">
                      Sorry, there was an error sending your message. Please try again or contact us directly at reg@vebuild.com.
                    </div>
                  )}
                </form>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <h3>LLC Formation Support</h3>
                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="contact-icon">📧</div>
                    <div>
                      <h4>Email Us</h4>
                      <a href="mailto:reg@vebuild.com" className="contact-link">
                        <p>reg@vebuild.com</p>
                      </a>
                      <p>LLC specialists available</p>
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
                    <div className="contact-icon">🏢</div>
                    <div>
                      <h4>Business Formation</h4>
                      <p>Expert LLC Formation</p>
                      <p>All 50 States Available</p>
                      <p>Fast & Reliable Service</p>
                    </div>
                  </div>
                </div>

                <div className="contact-benefits">
                  <h4>Why Choose VeBuild LLC Services?</h4>
                  <ul>
                    <li>✓ 100+ LLCs Successfully Formed</li>
                    <li>✓ Expert Legal Review</li>
                    <li>✓ 99% State Approval Rate</li>
                    <li>✓ Lifetime Customer Support</li>
                    <li>✓ Money-Back Guarantee</li>
                    <li>✓ Fast Processing Times</li>
                  </ul>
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
                <h4>How long does LLC formation take?</h4>
                <p>Most LLCs are formed within 7-14 business days, depending on the state. We offer expedited processing for faster turnaround.</p>
              </div>
              <div className="faq-item">
                <h4>Do you provide registered agent service?</h4>
                <p>Yes! We provide registered agent service for all 50 states, included with our Professional and Premium packages.</p>
              </div>
              <div className="faq-item">
                <h4>Which state is best for my LLC?</h4>
                <p>We'll help you choose the best state based on your business type, location, and tax considerations during consultation.</p>
              </div>
              <div className="faq-item">
                <h4>What documents will I receive?</h4>
                <p>You'll receive Articles of Organization, Operating Agreement, EIN confirmation, and compliance calendar upon completion.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <QRFooter />
    </div>
    </>
  );
}
