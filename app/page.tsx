'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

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
  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />        <div className="first">
          <ThreeJSClient key="main-statue" />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h1 className="hero-main-title">Building Tomorrow, Today</h1>
              <p className="hero-subtitle">Where Innovation Meets Artistry</p>
              <div className="hero-divider"></div>
            </div>
          </div>
        </div>        <div className="second">
          <div className="second-container">            <ul>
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
          </div>          <div id="canvas-container-details">
            <InteractiveStatue key="interactive-statue" selectedService={selectedService} />
          </div>
        </div>
        <div className="third">
          <div className="third-container">
            <div className="third-content">
              <h1>Our Projects</h1>
              <p>
                Here are some of the projects we have worked on:
              </p>
              <ul>
                <li><a href="https://glenfallsrest.com/" target="_blank">Glen Falls Rest</a></li>
                <li><a href="https://thepremiumsupport.com/" target="_blank">The Premium Support</a></li>
                <li><a href="https://beurolink.com/" target="_blank">BeuroLink (Ongoing)</a></li>
                <li><a href="https://digimind.pro/" target="_blank">DigiMind</a></li>
                <li><a href="http://technoblueautomart.top/" target="_blank">TechnoBlue Automart</a></li>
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
