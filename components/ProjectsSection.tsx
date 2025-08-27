'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ProjectsSection() {
  const [isClient, setIsClient] = useState(false);
  const [loadedIframes, setLoadedIframes] = useState<Set<string>>(new Set());
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const pathname = usePathname();

  // Determine if we're on the French page
  const isFrench = pathname.startsWith('/fr');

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
      } else {
        // Desktop: Initialize lazy loading and performance optimization
        initializeDesktopPreview();
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(initializePreview, 100);
    return () => clearTimeout(timer);
  }, []);

  // Desktop preview initialization with performance optimizations
  const initializeDesktopPreview = () => {
    // Create intersection observer for lazy loading
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const projectUrl = target.getAttribute('data-url');
            if (projectUrl && !loadedIframes.has(projectUrl)) {
              // Only load iframe when actually needed
              loadIframe(projectUrl);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    // Observe all project items
    const projectItems = document.querySelectorAll('.third-content li');
    projectItems.forEach((item) => observerRef.current?.observe(item));

    // Add hover handlers with debouncing
    projectItems.forEach((item, index) => {
      let hoverTimeout: NodeJS.Timeout;
      
      item.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimeout);
        hoverTimeout = setTimeout(() => {
          const url = item.querySelector('a')?.href;
          if (url) {
            setActivePreview(url);
            loadIframe(url);
          }
        }, 150); // Debounce hover
      });

      item.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimeout);
        setActivePreview(null);
      });
    });
  };

  // Load iframe only when needed
  const loadIframe = (url: string) => {
    if (loadedIframes.has(url)) return;
    
    setLoadedIframes(prev => new Set([...prev, url]));
    
    // Set a timeout to prevent hanging iframes
    setTimeout(() => {
      console.log(`Iframe load timeout for: ${url}`);
    }, 10000); // 10 second timeout
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="third" id="projects">
      <div className="third-container">
        <div className="third-content">
          <h2>{isFrench ? 'Quelques-uns de Nos Projets' : 'Some of Our Projects'}</h2>
          <p>{isFrench ? 'Voici quelques-uns des projets sur lesquels nous avons travaillé :' : 'Here are some of the projects we have worked on:'}</p>
          <ul>
            <li data-url="https://glenfallsrest.com/">
              <a href="https://glenfallsrest.com/" target="_blank">Glen Falls Rest</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Glen Falls Rest</div>
                <div className="preview-content">
                  {loadedIframes.has('https://glenfallsrest.com/') ? (
                    <iframe 
                      src="https://glenfallsrest.com/" 
                      title="Glen Falls Rest Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('Glen Falls Rest loaded')}
                      onError={() => console.error('Glen Falls Rest failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://glenfallsrest.com/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter glenfallsrest.com →' : 'Visit glenfallsrest.com →'}
                  </a>
                </div>
              </div>
            </li>
            <li data-url="https://thepremiumsupport.com/">
              <a href="https://thepremiumsupport.com/" target="_blank">The Premium Support</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">The Premium Support</div>
                <div className="preview-content">
                  {loadedIframes.has('https://thepremiumsupport.com/') ? (
                    <iframe 
                      src="https://thepremiumsupport.com/" 
                      title="The Premium Support Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('The Premium Support loaded')}
                      onError={() => console.error('The Premium Support failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://thepremiumsupport.com/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter thepremiumsupport.com →' : 'Visit thepremiumsupport.com →'}
                  </a>
                </div>
              </div>
            </li>
            <li data-url="https://beurolink.com/">
              <a href="https://beurolink.com/" target="_blank">{isFrench ? 'BeuroLink (En cours)' : 'BeuroLink (Ongoing)'}</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">BeuroLink</div>
                <div className="preview-content">
                  {loadedIframes.has('https://beurolink.com/') ? (
                    <iframe 
                      src="https://beurolink.com/" 
                      title="BeuroLink Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('BeuroLink loaded')}
                      onError={() => console.error('BeuroLink failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://beurolink.com/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter beurolink.com →' : 'Visit beurolink.com →'}
                  </a>
                </div>
              </div>
            </li>
            <li data-url="https://jetsera.com/">
              <a href="https://jetsera.com/" target="_blank">{isFrench ? 'Jetsera (En cours)' : 'Jetsera (Ongoing)'}</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Jetsera</div>
                <div className="preview-content">
                  {loadedIframes.has('https://jetsera.com/') ? (
                    <iframe 
                      src="https://jetsera.com/" 
                      title="Jetsera Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('Jetsera loaded')}
                      onError={() => console.error('Jetsera failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://jetsera.com/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter jetsera.com →' : 'Visit jetsera.com →'}
                  </a>
                </div>
              </div>
            </li>
            <li data-url="https://digimind.top/">
              <a href="https://digimind.top/" target="_blank">DigiMind</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">DigiMind</div>
                <div className="preview-content">
                  {loadedIframes.has('https://digimind.top/') ? (
                    <iframe 
                      src="https://digimind.top/" 
                      title="DigiMind Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('DigiMind loaded')}
                      onError={() => console.error('DigiMind failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://digimind.top/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter digimind.top →' : 'Visit digimind.top →'}
                  </a>
                </div>
              </div>
            </li>
            <li data-url="https://jespera.com/">
              <a href="https://jespera.com/" target="_blank">{isFrench ? 'Jespera (En cours)' : 'Jespera (Ongoing)'}</a>
              <div className="website-preview-popup">
                <button className="close-btn" title="Close preview">×</button>
                <div className="preview-header">Jespera</div>
                <div className="preview-content">
                  {loadedIframes.has('https://jespera.com/') ? (
                    <iframe 
                      src="https://jespera.com/" 
                      title="Jespera Preview"
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => console.log('Jespera loaded')}
                      onError={() => console.error('Jespera failed to load')}
                    />
                  ) : (
                    <div className="iframe-placeholder">
                      <div className="loading-message">{isFrench ? 'Chargement de l\'aperçu...' : 'Loading preview...'}</div>
                    </div>
                  )}
                </div>
                <div className="preview-footer">
                  <a href="https://jespera.com/" target="_blank" className="visit-site-btn">
                    {isFrench ? 'Visiter jespera.com →' : 'Visit jespera.com →'}
                  </a>
                </div>
              </div>
            </li>
          </ul>
          <div className="footer">
            <p>{isFrench ? 'Autonomiser les entreprises avec des solutions web innovantes' : 'Empowering businesses with innovative web solutions'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
