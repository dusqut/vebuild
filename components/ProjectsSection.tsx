'use client';

import { useEffect, useState } from 'react';

export default function ProjectsSection() {
  const [isClient, setIsClient] = useState(false);

  // Ensure client-side only execution to prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
    
    // Initialize website preview functionality after client-side mount
    const initializePreview = () => {
      // Enhanced mobile detection
      const isMobile = window.innerWidth <= 768 || 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

      if (isMobile) {
        // Mobile-specific initialization
        const popups = document.querySelectorAll('.third .website-preview-popup, .third-content .website-preview-popup');
        popups.forEach(popup => {
          (popup as HTMLElement).style.display = 'none';
        });
        
        // Ensure project links work normally on mobile
        const projectLinks = document.querySelectorAll('.third-content li a');
        projectLinks.forEach((link) => {
          const newLink = link.cloneNode(true);
          link.parentNode?.replaceChild(newLink, link);
        });
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(initializePreview, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="third" id="projects">
      <div className="third-container">
        <div className="third-content">
          <h1>Our Projects</h1>
          <p>Here are some of the projects we have worked on:</p>
          <ul>
            <li>
              <a href="https://glenfallsrest.com/" target="_blank">Glen Falls Rest</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Glen Falls Rest</div>
                <div className="preview-content">
                  <iframe 
                    src="https://glenfallsrest.com/" 
                    title="Glen Falls Rest Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="https://glenfallsrest.com/" target="_blank" className="visit-site-btn">
                    Visit glenfallsrest.com →
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a href="https://thepremiumsupport.com/" target="_blank">The Premium Support</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">The Premium Support</div>
                <div className="preview-content">
                  <iframe 
                    src="https://thepremiumsupport.com/" 
                    title="The Premium Support Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="https://thepremiumsupport.com/" target="_blank" className="visit-site-btn">
                    Visit thepremiumsupport.com →
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a href="https://beurolink.com/" target="_blank">BeuroLink (Ongoing)</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">BeuroLink</div>
                <div className="preview-content">
                  <iframe 
                    src="https://beurolink.com/" 
                    title="BeuroLink Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="https://beurolink.com/" target="_blank" className="visit-site-btn">
                    Visit beurolink.com →
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a href="https://jetsera.com/" target="_blank">Jetsera (Ongoing)</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Jetsera</div>
                <div className="preview-content">
                  <iframe 
                    src="https://jetsera.com/" 
                    title="Jetsera Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="https://jetsera.com/" target="_blank" className="visit-site-btn">
                    Visit jetsera.com →
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a href="https://digimind.top/" target="_blank">DigiMind</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">DigiMind</div>
                <div className="preview-content">
                  <iframe 
                    src="https://digimind.top/" 
                    title="DigiMind Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="https://digimind.top/" target="_blank" className="visit-site-btn">
                    Visit digimind.top →
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a href="http://jespera.com/" target="_blank">Jespera</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Jespera</div>
                <div className="preview-content">
                  <iframe 
                    src="http://jespera.com/" 
                    title="Jespera Preview"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="preview-footer">
                  <a href="http://jespera.com/" target="_blank" className="visit-site-btn">
                    Visit jespera.com →
                  </a>
                </div>
              </div>
            </li>
          </ul>
          <div className="footer">
            <p>Empowering businesses with innovative web solutions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
