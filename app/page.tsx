'use client';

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

export default function Home() {
  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />        <div className="first">
          <ThreeJSClient />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h1 className="hero-main-title">Building Tomorrow, Today</h1>
              <p className="hero-subtitle">Where Innovation Meets Artistry</p>
              <div className="hero-divider"></div>
              <p className="hero-description">
                Transform your vision into stunning digital reality with VeBuild's 
                expert web development services
              </p>
            </div>
          </div>
        </div>
        <div className="second">
          <div className="second-container">
            <h1>Welcome to VeBuild</h1>
            <p>
              At VeBuild, we specialize in creating stunning, high-performance websites tailored to your business needs. Our expertise spans across various industries, ensuring a unique and impactful online presence for every client.
            </p>
            <p>
              Explore our portfolio to see how we bring ideas to life with cutting-edge technology and creative design.
            </p>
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
            </div>            <div className="third-statue">
              <InteractiveStatue />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
