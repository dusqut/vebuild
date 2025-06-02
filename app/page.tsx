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

// Goddess data for the second section
const goddessData = {
  aglaea: "She was venerated as the goddess of beauty, splendor, glory, magnificence, and adornment. She is the youngest of the Charites according to Hesiod. Aglaea is one of three daughters of Zeus and either the Oceanid Eurynome, or of Eunomia, the goddess of good order and lawful conduct.",
  thalia: "Thalia, whose name means 'to flourish,' was the goddess of festivity and rich banquets. She represented the abundance of life and the joy found in celebration. Often depicted with a cornucopia, she embodies the prosperity that comes from community and shared happiness.",
  euphre: "Euphrosyne, meaning 'mirth,' was the goddess of joy and happiness. She brought laughter and delight to both mortals and immortals. Her presence was said to lighten hearts and bring hope during the darkest times, representing the power of positive emotion."
};

export default function Home() {
  const [selectedGoddess, setSelectedGoddess] = useState<'aglaea' | 'thalia' | 'euphre'>('aglaea');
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
          <div className="second-container">
            <ul>
              <li 
                id="aglaea" 
                className={selectedGoddess === 'aglaea' ? 'active' : ''}
                onClick={() => setSelectedGoddess('aglaea')}
              >
                Aglaea
              </li>
              <li 
                id="thalia" 
                className={selectedGoddess === 'thalia' ? 'active' : ''}
                onClick={() => setSelectedGoddess('thalia')}
              >
                Thalia
              </li>
              <li 
                id="euphre" 
                className={selectedGoddess === 'euphre' ? 'active' : ''}
                onClick={() => setSelectedGoddess('euphre')}
              >
                Euphre
              </li>
            </ul>
            <p id="content">{goddessData[selectedGoddess]}</p>
          </div>          <div id="canvas-container-details">
            <InteractiveStatue key="interactive-statue" selectedGoddess={selectedGoddess} />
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
