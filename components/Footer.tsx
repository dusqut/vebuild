import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="footer-logo-text">VeBuild</span>
              <span className="footer-logo-tagline">Web Development Studio</span>
            </div>
            <p className="footer-description">
              Empowering businesses with innovative web solutions. We create stunning, 
              high-performance websites tailored to your unique needs.
            </p>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li><a href="#web-development">Web Development</a></li>
              <li><a href="#ui-ux-design">UI/UX Design</a></li>
              <li><a href="#e-commerce">E-commerce Solutions</a></li>
              <li><a href="#maintenance">Website Maintenance</a></li>
              <li><a href="#consulting">Technical Consulting</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#projects">Portfolio</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Get In Touch</h3>
            <div className="footer-contact">
              <p>
                <span className="contact-label">Email:</span>
                <a href="mailto:hello@vebuild.com">hello@vebuild.com</a>
              </p>
              <p>
                <span className="contact-label">Phone:</span>
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </p>
              <div className="social-links">
                <a href="#" aria-label="LinkedIn" className="social-link">
                  <span>LinkedIn</span>
                </a>
                <a href="#" aria-label="GitHub" className="social-link">
                  <span>GitHub</span>
                </a>
                <a href="#" aria-label="Twitter" className="social-link">
                  <span>Twitter</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} VeBuild. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
