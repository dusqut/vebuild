'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isDonatePopupOpen, setDonatePopupOpen] = useState(false);
  const [showCrypto, setShowCrypto] = useState(false);
  const [showUpiQR, setShowUpiQR] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleCryptoClick = (address: string) => {
    navigator.clipboard.writeText(address).then(() => {
      alert(`Copied to clipboard: ${address}`);
    });
  };

  // Auto-close modal after 5 seconds
  React.useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        setShowModal(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [showModal]);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <Link href="/" className="footer-logo">
              <span className="footer-logo-text">VeBuild</span>
              <span className="footer-logo-tagline">Tech & Business, Simplified</span>
            </Link>
            <p className="footer-description">
              Empowering businesses with innovative web solutions. We create stunning, 
              high-performance websites tailored to your unique needs.
            </p>
          </div>          {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li><Link href="/services#web-development">Web Development</Link></li>
              <li><Link href="/services#ui-ux-design">UI/UX Design</Link></li>
              <li><Link href="/services#e-commerce">E-commerce Solutions</Link></li>
              <li><Link href="/services#maintenance">Website Maintenance</Link></li>
              <li><Link href="/services#consulting">Technical Consulting</Link></li>
            </ul>
          </div>          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>              
              <li><Link href="/about#process">Our Process</Link></li>
              <li><Link href="/#projects">Testimonials</Link></li>
              <li><Link href="/about#team">Our Team</Link></li>
              <li><a href="https://speed.vebuild.com" target="_blank" rel="noopener noreferrer">Internet Speed</a></li>
              <li><a href="https://qr.vebuild.com" target="_blank" rel="noopener noreferrer">QR Generator</a></li>
              <li><Link href="/blog">blog</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Get In Touch</h3>
            <div className="footer-contact">
              <p>
                <span className="contact-label">Email:</span>
                <a href="mailto:projects@vebuild.com">projects@vebuild.com</a>
              </p>
              <p>
                <span className="contact-label">WhatsApp:</span>
                <a href="https://wa.me/94702047140">+94 (70) 20-47-140</a>
                <a href="https://wa.me/31687269540">+31 (6) 872-69-540</a>
                <a href="https://wa.me/14504239536">+1 (450) 423-95-36</a>
              </p>
              <p>
                <span className="contact-label">Phone:</span>
                <a href="tel:+94702047140">+94 (70) 20-47-140</a>
              </p>              
              <div className="social-links">
                <Link href="https://www.linkedin.com/company/vebuild/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-link icon-link">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                  </svg>
                </Link>
                <Link href="http://instagram.com/vebuild_com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link icon-link">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.036.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                  </svg>
                </Link>
                <Link href="https://www.facebook.com/vebuild" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link icon-link">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                  </svg>
                </Link>
                <button onClick={() => setDonatePopupOpen(true)} aria-label="Donate Us" className="social-link">
                  <span>Donate Us</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {isDonatePopupOpen && (
          <div className="donate-popup-overlay">
            <div className="donate-popup">
              <button onClick={() => { setDonatePopupOpen(false); setShowCrypto(false); setShowUpiQR(false); }} className="close-popup-button">&times;</button>
              {!showCrypto && !showUpiQR ? (
                <>
                  <h2>Donate to VeBuild</h2>
                  <p>Your support helps us continue to innovate and provide great services.</p>
                  <div className="donate-options">
                    <a href="https://buymeacoffee.com/vebuild" target="_blank" rel="noopener noreferrer" className="donate-option-button">
                      Buy Us a Coffee
                    </a>
                    <button onClick={() => setShowCrypto(true)} className="donate-option-button">
                      Crypto Currency
                    </button>
                    <button onClick={() => setShowUpiQR(true)} className="donate-option-button">
                      UPI / QR Code
                    </button>
                  </div>
                </>
              ) : showCrypto ? (
                <>
                  <h2>Crypto Donations</h2>
                  <p>Click on an address to copy it.</p>
                  <div className="crypto-wallets">
                    <div className="wallet">
                      <strong>USDT (Optimism):</strong>
                      <button className="crypto-address" onClick={() => handleCryptoClick('0x6b185ec0e5d79816fdb07496b2e0149d1119677b')}>
                        <span>0x6b18...677b</span>
                        <svg fill="#ffffff" height="16px" width="16px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
                          viewBox="0 0 488.3 488.3" xmlSpace="preserve">
                        <g>
                          <g>
                            <path d="M314.25,85.4h-227c-21.3,0-38.6,17.3-38.6,38.6v325.7c0,21.3,17.3,38.6,38.6,38.6h227c21.3,0,38.6-17.3,38.6-38.6V124    C352.75,102.7,335.45,85.4,314.25,85.4z M325.75,449.6c0,6.4-5.2,11.6-11.6,11.6h-227c-6.4,0-11.6-5.2-11.6-11.6V124    c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6V449.6z"/>
                            <path d="M400.65,0h-227c-21.3,0-38.6,17.3-38.6,38.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5c0-6.4,5.2-11.6,11.6-11.6h227    c6.4,0,11.6,5.2,11.6,11.6v325.7c0,6.4-5.2,11.6-11.6,11.6c-7.5,0-13.5,6,13.5-13.5s6,13.5,13.5,13.5c21.3,0,38.6-17.3,38.6-38.6    V38.6C439.15,17.3,421.85,0,400.65,0z"/>
                          </g>
                        </g>
                        </svg>
                      </button>
                    </div>
                    <div className="wallet">
                      <strong>USDT (BEP20):</strong>
                      <button className="crypto-address" onClick={() => handleCryptoClick('0x6b185ec0e5d79816fdb07496b2e0149d1119677b')}>
                        <span>0x6b18...677b</span>
                        <svg fill="#ffffff" height="16px" width="16px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
                          viewBox="0 0 488.3 488.3" xmlSpace="preserve">
                        <g>
                          <g>
                            <path d="M314.25,85.4h-227c-21.3,0-38.6,17.3-38.6,38.6v325.7c0,21.3,17.3,38.6,38.6,38.6h227c21.3,0,38.6-17.3,38.6-38.6V124    C352.75,102.7,335.45,85.4,314.25,85.4z M325.75,449.6c0,6.4-5.2,11.6-11.6,11.6h-227c-6.4,0-11.6-5.2-11.6-11.6V124    c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6V449.6z"/>
                            <path d="M400.65,0h-227c-21.3,0-38.6,17.3-38.6,38.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5c0-6.4,5.2-11.6,11.6-11.6h227    c6.4,0,11.6,5.2,11.6,11.6v325.7c0,6.4-5.2,11.6-11.6,11.6c-7.5,0-13.5,6,13.5-13.5s6,13.5,13.5,13.5c21.3,0,38.6-17.3,38.6-38.6    V38.6C439.15,17.3,421.85,0,400.65,0z"/>
                          </g>
                        </g>
                        </svg>
                      </button>
                    </div>
                    <div className="wallet">
                      <strong>USDC (Sui):</strong>
                      <button className="crypto-address" onClick={() => handleCryptoClick('0xa23dc39e663e17c4c28d47c19450dc59d80d0036b01060757f0c9b13c7b080ec')}>
                        <span>0xa23d...80ec</span>
                        <svg fill="#ffffff" height="16px" width="16px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
                          viewBox="0 0 488.3 488.3" xmlSpace="preserve">
                        <g>
                          <g>
                            <path d="M314.25,85.4h-227c-21.3,0-38.6,17.3-38.6,38.6v325.7c0,21.3,17.3,38.6,38.6,38.6h227c21.3,0,38.6-17.3,38.6-38.6V124    C352.75,102.7,335.45,85.4,314.25,85.4z M325.75,449.6c0,6.4-5.2,11.6-11.6,11.6h-227c-6.4,0-11.6-5.2-11.6-11.6V124    c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6V449.6z"/>
                            <path d="M400.65,0h-227c-21.3,0-38.6,17.3-38.6,38.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5c0-6.4,5.2-11.6,11.6-11.6h227    c6.4,0,11.6,5.2,11.6,11.6v325.7c0,6.4-5.2,11.6-11.6,11.6c-7.5,0-13.5,6,13.5-13.5s6,13.5,13.5,13.5c21.3,0,38.6-17.3,38.6-38.6    V38.6C439.15,17.3,421.85,0,400.65,0z"/>
                          </g>
                        </g>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <button onClick={() => setShowCrypto(false)} className="back-button">Back</button>
                </>
              ) : (
                <>
                  <h2>UPI / Union Pay QR Payments</h2>
                  <p>Scan this QR code to make a payment via UPI, Union Pay, or Lanka QR</p>
                  <div className="qr-code-container">
                    <img 
                      src="/qr-code-upi.jpg" 
                      alt="UPI QR Code" 
                      className="qr-code-image" 
                    />
                  </div>
                  <button onClick={() => setShowUpiQR(false)} className="back-button">Back</button>
                </>
              )}
            </div>
          </div>
        )}


        {/* Bottom Bar */}
      <div className="footer-bottom py-4 px-6 border-t text-sm flex flex-col md:flex-row justify-between items-center text-gray-700">
        <p className="copyright">
          © {currentYear}{' '}
          <button
            onClick={() => setShowModal(true)}
            className="text-blue-600 hover:underline"
          >
            VeBuild LLC
          </button>. All rights reserved.
        </p>
        <div className="footer-bottom-links mt-2 md:mt-0 flex gap-4">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl relative border-2 border-gray-300 outline outline-2 outline-gray-400 outline-offset-1">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">VeBuild LLC</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Legal Business Address</h3>
                <p className="text-gray-800 leading-relaxed">
                  1209 Mountain Road Pl NE Ste R<br />
                  Albuquerque, NM 87110<br />
                  United States of America
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">Business Registration</h3>
                <p className="text-gray-700 text-sm mb-3">
                  VeBuild LLC is a legally registered business entity. You can verify our registration status through the official New Mexico business database.
                </p>
                <a
                  href="https://enterprise.sos.nm.gov/search/business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Verify Registration
                </a>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-gray-500">
                  This information is provided for transparency and legal compliance purposes.
                </p>
              </div>
            </div>
            
            <div className="flex justify-center">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
              >
                Close
              </button>
            </div>
            
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
      </div>

      <style jsx>{`
        .social-links {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .social-link {
          color: #007bff;
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
        }
        .social-link:hover {
          color: #0056b3;
        }
        .icon-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.1);
          transition: background-color 0.2s ease;
        }
        .icon-link:hover {
          background-color: rgba(255, 255, 255, 0.2);
        }
        .donate-popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .donate-popup {
          background: #1a1a1a;
          padding: 30px;
          border-radius: 10px;
          width: 90%;
          max-width: 500px;
          text-align: center;
          position: relative;
          border: 2px solid #4a5568;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        .donate-popup h2 {
          margin-bottom: 15px;
          color: #fff;
        }
        .donate-popup p {
          margin-bottom: 25px;
          color: #ccc;
        }
        .donate-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .donate-option-button {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.2s ease;
          text-decoration: none;
          display: block;
        }
        .donate-option-button:hover {
          background-color: #0056b3;
        }
        .close-popup-button {
          position: absolute;
          top: 10px;
          right: 15px;
          background: none;
          border: none;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
        }
        .crypto-wallets {
          text-align: left;
          margin-bottom: 20px;
        }
        .wallet {
          margin-bottom: 15px;
        }
        .wallet strong {
          color: #fff;
          display: block;
          margin-bottom: 5px;
        }
        .crypto-address {
          background: #333;
          color: #eee;
          border: 1px solid #555;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          width: 100%;
          text-align: left;
          font-family: monospace;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .crypto-address:hover {
          background: #444;
        }
        .back-button {
          background: #555;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        .back-button:hover {
          background: #666;
        }
        .qr-code-container {
          display: flex;
          justify-content: center;
          margin: 20px 0;
        }
        .qr-code-image {
          max-width: 220px;
          height: auto;
          border: 5px solid white;
          border-radius: 8px;
        }
      `}</style>
    </footer>
  );
}
