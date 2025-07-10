import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectsSection from '../components/ProjectsSection';
import Image from 'next/image';
import Link from 'next/link';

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

// Testimonials data
const testimonials = [
  {
    name: "Yogan Vigneshan",
    company: "Glen Falls Rest",
    text: "VeBuild completely transformed our online presence. Their Three.js implementation brought our vision to life in ways we couldn't have imagined. Professional, responsive, and incredibly talented team.",
    position: "Director"
  },
  {
    name: "Deemantha De Zoysa",
    company: "The Premium Support",
    text: "Working with VeBuild was a game-changer for our business. Their attention to detail and technical expertise delivered a website that not only looks amazing but performs exceptionally well.",
    position: "CEO"
  },
  {
    name: "Elena Rodriguez",
    company: "BeuroLink",
    text: "The team at VeBuild consistently exceeds our expectations. Their innovative approach to web development and problem-solving has made them an invaluable partner in our digital growth.",
    position: "Product Manager"
  }
];


export default function Home() {

  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
        {/* Main SEO H1 */}
        <h1 style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          VeBuild - Modern Web Development Studio | Three.js & React Experts
        </h1>
        
        {/* Hero Section */}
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

        {/* Services Section */}
        <ClientInteractions />
        
        {/* About Us Section */}
        <div className="about-section homepage-section" id="about">
          <div className="container">
            <h2 className="section-title">About VeBuild</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  Founded in 2024, VeBuild is a forward-thinking web development studio specializing in 
                  creating immersive digital experiences using cutting-edge technologies like Three.js, 
                  React, and Next.js. Our mission is to bridge the gap between artistic vision and technical 
                  execution, delivering websites that don't just function flawlessly but also captivate and engage.
                </p>
                <p>
                  Based in London with a global client base, our team of developers, designers, and digital 
                  strategists work collaboratively to push the boundaries of what's possible on the web. 
                  We believe in sustainable development practices, accessible design, and performance-first 
                  implementations that ensure your digital presence stands out in today's competitive landscape.
                </p>
                <Link href="/about" className="learn-more-btn">Learn more about our story</Link>
              </div>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">35+</span>
                  <span className="stat-label">Completed Projects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">35+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">2+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Expanded Services Section */}
        <div className="services-overview homepage-section">
          <div className="container">
            <h2 className="section-title">Our Comprehensive Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">
                  <Image src="/globe.svg" alt="Web Development Icon" width={48} height={48} />
                </div>
                <h3>Web Development</h3>
                <p>
                  Custom website development using modern frameworks and libraries. We build responsive, 
                  performant, and accessible websites that work flawlessly across all devices and platforms.
                </p>
                <ul className="service-features">
                  <li>React & Next.js Applications</li>
                  <li>E-commerce Solutions</li>
                  <li>Progressive Web Apps</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <Image src="/window.svg" alt="3D Interactive Experiences Icon" width={48} height={48} />
                </div>
                <h3>3D Interactive Experiences</h3>
                <p>
                  Immersive 3D experiences that set your brand apart. Using Three.js and WebGL, we create 
                  interactive 3D elements that enhance user engagement and create memorable digital journeys.
                </p>
                <ul className="service-features">
                  <li>Three.js Implementations</li>
                  <li>WebGL Animations</li>
                  <li>Interactive 3D Models</li>
                </ul>
              </div>
              
              <div className="service-card">
                <div className="service-icon">
                  <Image src="/file.svg" alt="Digital Strategy Icon" width={48} height={48} />
                </div>
                <h3>Digital Strategy</h3>
                <p>
                  Strategic planning and execution for your digital presence. We help businesses define 
                  their online strategy, improve conversion rates, and achieve tangible business results.
                </p>
                <ul className="service-features">
                  <li>SEO Optimization</li>
                  <li>Performance Audits</li>
                  <li>Conversion Rate Optimization</li>
                </ul>
              </div>
            </div>
            <div className="service-cta">
              <Link href="/services" className="services-btn">Explore all our services</Link>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <ProjectsSection />
        
        {/* Testimonials Section */}
        <div className="testimonials-section homepage-section">
          <div className="container">
            <h2 className="section-title">Client Success Stories</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div className="testimonial-card" key={index}>
                  <div className="testimonial-content">
                    <p className="testimonial-text">"{testimonial.text}"</p>
                    <div className="testimonial-author">
                      <p className="author-name">{testimonial.name}</p>
                      <p className="author-position">{testimonial.position}, {testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Why Choose Us Section */}
        <div className="why-choose-us homepage-section">
          <div className="container">
            <h2 className="section-title">Why Choose VeBuild</h2>
            <div className="features-grid">
              <div className="feature">
                <h3>Technical Excellence</h3>
                <p>Our team consists of experts in the latest web technologies, ensuring your project is built with the best practices and cutting-edge solutions.</p>
              </div>
              <div className="feature">
                <h3>Creative Vision</h3>
                <p>We blend artistic creativity with technical expertise to create unique digital experiences that capture your brand's essence.</p>
              </div>
              <div className="feature">
                <h3>Performance Focus</h3>
                <p>We optimize every project for speed and efficiency, ensuring your website performs exceptionally well in all metrics.</p>
              </div>
              <div className="feature">
                <h3>Collaborative Process</h3>
                <p>We work closely with our clients, maintaining transparent communication throughout the development process.</p>
              </div>
              <div className="feature">
                <h3>Ongoing Support</h3>
                <p>Our relationship doesn't end at launch. We provide continued support and maintenance to keep your digital presence running smoothly.</p>
              </div>
              <div className="feature">
                <h3>Future-Proof Solutions</h3>
                <p>We build with scalability and future expansion in mind, ensuring your digital investment continues to deliver value for years to come.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to Action Section */}
        <div className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Transform Your Digital Presence?</h2>
              <p>Let's collaborate to create an exceptional web experience that elevates your brand and drives results.</p>
              <div className="cta-buttons">
                <Link href="/contact" className="primary-btn cta-button">Start Your Project</Link>
                <Link href="/services" className="secondary-btn cta-button" style={{background: 'transparent', border: '2px solid #fff', color: '#fff'}}>Explore Services</Link>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
