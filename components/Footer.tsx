import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <Link href="/" className="footer-logo">
              <span className="footer-logo-text">VeBuild</span>
              <span className="footer-logo-tagline">Web Development Studio</span>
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
              </p>
              <p>
                <span className="contact-label">Phone:</span>
                <a href="tel:+94702047140">+94 (70) 20-47-140</a>
              </p>              
              <div className="social-links">
                <Link href="https://www.linkedin.com/company/vebuild/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
                  <span>Linkedin</span>
                </Link>
                <Link href="http://instagram.com/vebuild_com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
                  <span>Instagram</span>
                </Link>
                <Link href="https://www.facebook.com/vebuild" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
                  <span>Facebook</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} VeBuild. All rights reserved.
            </p>            <div className="footer-bottom-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
