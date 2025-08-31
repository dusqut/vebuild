'use client';

import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';
import Navbar from '../../../components/NavbarFR';
import Footer from '../../../components/FooterFR';
import { trackContactForm, trackEvent, META_EVENTS } from '../../../utils/metaPixel';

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
      setEmailError('L\'email n\'est pas valide');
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
      setEmailError('L\'email n\'est pas valide');
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Check if reCAPTCHA is completed
      if (!recaptchaToken) {
        throw new Error('Veuillez compléter la vérification reCAPTCHA.');
      }

      console.log('Validation du token reCAPTCHA...');
      const recaptchaResponse = await fetch('/api/validate-recaptcha-v2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: recaptchaToken }),
      });

      const recaptchaData = await recaptchaResponse.json();
      console.log('Réponse de validation reCAPTCHA:', recaptchaData);

      if (!recaptchaData.success) {
        throw new Error(`Échec de la validation reCAPTCHA: ${recaptchaData.message || 'Erreur inconnue'}`);
      }

      console.log('Validation reCAPTCHA réussie, envoi de l\'email...');

      // EmailJS configuration
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Configuration EmailJS manquante');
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
        content_name: 'Soumission du formulaire de contact',
        content_category: formData.service || 'Demande générale',
        value: formData.budget || 'Non spécifié',
        currency: 'EUR'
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
      console.error('Erreur de soumission:', error);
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
              <h1>Construisons Quelque Chose d'Extraordinaire Ensemble</h1>
              <p>Prêt à transformer votre présence digitale ? Contactez notre équipe d'experts et discutons de comment VeBuild peut donner vie à votre vision.</p>
            </div>
          </div>
        </section>

        <section className="contact-form-section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-form-container">
                <h2>Commencez Votre Projet</h2>
                <p>Remplissez le formulaire ci-dessous et nous vous répondrons sous 24 heures.</p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Nom Complet *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Jean Dupont"
                        ref={nameRef}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Adresse Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleEmailBlur}
                        required
                        placeholder="jean@entreprise.com"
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
                      <label htmlFor="company">Nom de l'Entreprise</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="si disponible uniquement"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Numéro de Téléphone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+33 6 12 34 56 78"
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="service">Service d'Intérêt *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Sélectionnez un service</option>
                        <option value="web-development">Développement Web</option>
                        <option value="ui-ux-design">Conception UI/UX</option>
                        <option value="e-commerce">Solutions E-commerce</option>
                        <option value="mobile-app">Développement d'Applications Mobiles</option>
                        <option value="seo-optimization">Optimisation SEO</option>
                        <option value="consulting">Conseil</option>
                        <option value="LLC">Création de LLC</option>
                        <option value="visit-visa">Traitement Visa Visite (Inde uniquement)</option>
                        <option value="digital-work">Tout Travail Numérique (15€/h)</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget">Budget du Projet</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                      >
                        <option value="">Sélectionnez une fourchette budgétaire</option>
                        <option value="under-250">Moins de 500€</option>
                        <option value="250-500">500€ - 1 000€</option>
                        <option value="500-1000">1 000€ - 2 000€</option>
                        <option value="1000-2000">2 000€ - 5 000€</option>
                        <option value="2000-5000">5 000€ - 10 000€</option>
                        <option value="over-5000">Plus de 10 000€</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Détails du Projet *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      placeholder="Parlez-nous de votre projet, objectifs, délais et exigences spécifiques..."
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
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}
                  </button>

                  {submitStatus === 'success' && (
                    <div className="form-message success">
                      Merci ! Votre message a été envoyé avec succès. Nous vous répondrons sous 24 heures.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="form-message error">
                      Désolé, une erreur s'est produite lors de l'envoi de votre message. Cela peut être dû à un problème réseau ou à un échec de validation reCAPTCHA. Veuillez réessayer.
                    </div>
                  )}
                </form>
              </div>

              {/* Contact Info */}
              <div className="contact-info">
                <h3>Entrer en Contact</h3>
                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="contact-icon">📧</div>
                    <div>
                      <h4>Écrivez-nous</h4>
                      <a href="mailto:projects@vebuild.com" className="contact-link">
                        <p>projects@vebuild.com</p>
                      </a>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="contact-icon">📞</div>
                    <div>
                      <h4>Appelez-nous</h4>
                      <a href="tel:+94702047140" className="contact-link">
                        <p>+94 (70) 204-7140</p>
                      </a>
                      <p>Lundi-Vendredi, 9h-18h EST</p>
                    </div>
                  </div>

                  <div className="contact-method">
                    <div className="contact-icon">📍</div>
                    <div>
                      <h4>Visitez-nous</h4>
                      <p>53, Mahabage Road</p>
                      <p>Ragama, Sri Lanka 11010</p>
                    </div>
                  </div>
                </div>

                {/* Payment Section */}
                <div className="payment-section">
                  <h4>Effectuer un Paiement</h4>
                  <p>Prêt à commencer ? Effectuez des paiements sécurisés pour votre projet.</p>
                  <a href="/fr/payment" className="payment-link">
                    <div className="payment-method">
                      <div className="contact-icon">💳</div>
                      <div>
                        <h4>Portail de Paiement Sécurisé</h4>
                        <p>Carte de Crédit, PayPal, Apple Pay & Crypto</p>
                        <p className="crypto-discount">💰 2% DE RÉDUCTION avec Cryptomonnaie</p>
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
            <h2>Questions Fréquemment Posées</h2>
            <div className="faq-grid">
              <div className="faq-item">
                <h4>Combien de temps prend un projet typique ?</h4>
                <p>Les délais de projet varient selon la complexité, mais la plupart des sites web prennent 4-8 semaines du début au lancement.</p>
              </div>
              <div className="faq-item">
                <h4>Fournissez-vous un support continu ?</h4>
                <p>Oui ! Nous proposons des packages de maintenance et un support continu pour maintenir votre site web opérationnel.</p>
              </div>
              <div className="faq-item">
                <h4>Quelles technologies utilisez-vous ?</h4>
                <p>Nous utilisons des technologies modernes comme React, Next.js, Node.js et plus pour créer des solutions rapides et évolutives.</p>
              </div>
              <div className="faq-item">
                <h4>Pouvez-vous travailler avec notre marque existante ?</h4>
                <p>Absolument ! Nous travaillerons avec vos directives de marque existantes ou vous aiderons à développer une nouvelle identité si nécessaire.</p>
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
