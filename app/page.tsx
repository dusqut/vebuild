import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectsSection from '../components/ProjectsSection';

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
  loading: () => <div></div>
});

const InteractiveStatue = dynamic(() => import('../components/InteractiveStatue'), {
  ssr: false,
  loading: () => <div></div>
});

// Import the client component for interactive functionality
const ClientInteractions = dynamic(() => import('./ClientInteractions'), {
  ssr: false,
});

// Web development pillars data for the second section
const serviceData = {
  design: "We create stunning, user-centered designs that captivate and engage. Our design philosophy focuses on creating beautiful, intuitive interfaces that not only look exceptional but also provide seamless user experiences. From concept to pixel-perfect execution, we ensure every element serves both form and function.",
  development: "Our development expertise brings designs to life with robust, scalable solutions. We leverage cutting-edge technologies and best practices to build fast, secure, and maintainable applications. From responsive websites to complex web applications, we deliver code that performs flawlessly across all platforms.",
  innovation: "We push boundaries with emerging technologies and creative solutions. Our innovation-driven approach ensures your project stays ahead of the curve, incorporating the latest trends in web development, AI integration, and interactive experiences that set your brand apart from the competition."
};

export default function Home() {

  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
        {/* SEO H1 - Hidden visually but accessible to search engines */}
        <h1 style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          VeBuild - Modern Web Development Studio | Three.js & React Experts
        </h1>
        
        <div className="first">
          <ThreeJSClient key="main-statue" />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h2 className="hero-main-title">Build Tomorrow, Today</h2>
              <p className="hero-subtitle">Where Innovation Meets Artistry</p>
              <div className="hero-divider"></div>
            </div>
          </div>
        </div>

        <ClientInteractions />
        
        <ProjectsSection />
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
