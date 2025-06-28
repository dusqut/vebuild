import React from 'react';
import Link from 'next/link';

export default function QRFooter() {
  const currentYear = new Date().getFullYear();
  const mainSiteUrl = 'https://vebuild.com';

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <Link href={mainSiteUrl} className="footer-logo">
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
              <li><Link href={`${mainSiteUrl}/services#web-development`}>Web Development</Link></li>
              <li><Link href={`${mainSiteUrl}/services#ui-ux-design`}>UI/UX Design</Link></li>
              <li><Link href={`${mainSiteUrl}/services#e-commerce`}>E-commerce Solutions</Link></li>
              <li><Link href={`${mainSiteUrl}/services#maintenance`}>Website Maintenance</Link></li>
              <li><Link href={`${mainSiteUrl}/services#consulting`}>Technical Consulting</Link></li>
            </ul>
          </div>          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link href={`${mainSiteUrl}/about`}>About Us</Link></li>
              <li><Link href={`${mainSiteUrl}/services`}>Services</Link></li>              
              <li><Link href={`${mainSiteUrl}/about#process`}>Our Process</Link></li>
              <li><Link href={`${mainSiteUrl}/#projects`}>Testimonials</Link></li>
              <li><Link href={`${mainSiteUrl}/about#team`}>Our Team</Link></li>
              <li><a href="https://speed.vebuild.com" target="_blank" rel="noopener noreferrer">Internet Speed</a></li>
              <li><Link href={`${mainSiteUrl}/blog`}>blog</Link></li>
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
              <Link href={`${mainSiteUrl}/privacy`}>Privacy Policy</Link>
              <Link href={`${mainSiteUrl}/terms`}>Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
