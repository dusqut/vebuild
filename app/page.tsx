'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useWebsitePreview } from '../hooks/useWebsitePreview';

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
});

const InteractiveStatue = dynamic(() => import('../components/InteractiveStatue'), {
  ssr: false,
});

// Web development pillars data for the second section
const serviceData = {
  design: "We create stunning, user-centered designs that captivate and engage. Our design philosophy focuses on creating beautiful, intuitive interfaces that not only look exceptional but also provide seamless user experiences. From concept to pixel-perfect execution, we ensure every element serves both form and function.",
  development: "Our development expertise brings designs to life with robust, scalable solutions. We leverage cutting-edge technologies and best practices to build fast, secure, and maintainable applications. From responsive websites to complex web applications, we deliver code that performs flawlessly across all platforms.",
  innovation: "We push boundaries with emerging technologies and creative solutions. Our innovation-driven approach ensures your project stays ahead of the curve, incorporating the latest trends in web development, AI integration, and interactive experiences that set your brand apart from the competition."
};

export default function Home() {
  const [selectedService, setSelectedService] = useState<'design' | 'development' | 'innovation'>('design');
  const [isMounted, setIsMounted] = useState(false);
    // Ensure client-side only execution to prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Initialize website preview functionality
  useWebsitePreview();

  if (!isMounted) {
    return (
      <ErrorBoundary>
        <div className="page">
          <Navbar />
          <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div>Loading...</div>
          </div>
        </div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
        <div className="first">
          <ThreeJSClient key="main-statue" />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h1 className="hero-main-title">Build Tomorrow, Today</h1>
              <p className="hero-subtitle">Where Innovation Meets Artistry</p>
              <div className="hero-divider"></div>
            </div>
          </div>
        </div>

        <div className="second">
          <div className="second-container">
            <ul>
              <li 
                id="design" 
                className={selectedService === 'design' ? 'active' : ''}
                onClick={() => setSelectedService('design')}
              >
                Design
              </li>
              <li 
                id="development" 
                className={selectedService === 'development' ? 'active' : ''}
                onClick={() => setSelectedService('development')}
              >
                Development
              </li>
              <li 
                id="innovation" 
                className={selectedService === 'innovation' ? 'active' : ''}
                onClick={() => setSelectedService('innovation')}
              >
                Innovation
              </li>
            </ul>
            <p id="content">{serviceData[selectedService]}</p>
          </div>
          <div id="canvas-container-details">
            <InteractiveStatue key="interactive-statue" selectedService={selectedService} />
          </div>
        </div>
        
        <div className="third" id="projects">
          <div className="third-container">
            <div className="third-content">
              <h1>Our Projects</h1>
              <p>Here are some of the projects we have worked on:</p>              <ul>
                <li>
                  <a href="https://glenfallsrest.com/" target="_blank">Glen Falls Rest</a>
                  <div className="website-preview-popup">
                    <button className="close-btn" title="Close preview">×</button>
                    <div className="preview-header">Glen Falls Rest</div>
                    <div className="preview-content">
                      <div className="loading-message">Loading preview...</div>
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
                      <div className="loading-message">Loading preview...</div>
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
                      <div className="loading-message">Loading preview...</div>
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
                      <div className="loading-message">Loading preview...</div>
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
                  <a href="https://digimind.pro/" target="_blank">DigiMind</a>
                  <div className="website-preview-popup">
                    <button className="close-btn" title="Close preview">×</button>
                    <div className="preview-header">DigiMind</div>
                    <div className="preview-content">
                      <div className="loading-message">Loading preview...</div>
                      <iframe 
                        src="https://digimind.pro/" 
                        title="DigiMind Preview"
                        loading="lazy"
                        sandbox="allow-same-origin allow-scripts allow-forms"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    <div className="preview-footer">
                      <a href="https://digimind.pro/" target="_blank" className="visit-site-btn">
                        Visit digimind.pro →
                      </a>
                    </div>
                  </div>
                </li>
                <li>
                  <a href="http://technoblueautomart.top/" target="_blank">TechnoBlue Automart</a>
                  <div className="website-preview-popup">
                    <button className="close-btn" title="Close preview">×</button>
                    <div className="preview-header">TechnoBlue Automart</div>
                    <div className="preview-content">
                      <div className="loading-message">Loading preview...</div>
                      <iframe 
                        src="http://technoblueautomart.top/" 
                        title="TechnoBlue Automart Preview"
                        loading="lazy"
                        sandbox="allow-same-origin allow-scripts allow-forms"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    <div className="preview-footer">
                      <a href="http://technoblueautomart.top/" target="_blank" className="visit-site-btn">
                        Visit technoblueautomart.top →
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
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
