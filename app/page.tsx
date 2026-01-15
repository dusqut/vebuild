import dynamic from 'next/dynamic';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectsSection from '../components/ProjectsSection';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import SearchBar from '@/components/SearchBar';

// Enhanced metadata for AI optimization
export const metadata: Metadata = {
  title: 'VeBuild - Web, Mobile Apps & LLC Creation Services | AI-Optimized Web Solutions',
  description: 'Professional website development, mobile app creation, and LLC formation services. Expert React, Next.js, Three.js developers. Get custom web applications, responsive websites, and business formation assistance.',
  keywords: 'website development, mobile app development, LLC creation, web application, React development, Next.js, Three.js, responsive website, custom web solutions, business formation, web development company',
  openGraph: {
    title: 'VeBuild - Complete Digital Solutions & Business Formation',
    description: 'Get professional websites, mobile apps, and LLC formation services. Expert developers specializing in React, Next.js, and Three.js interactive experiences.',
    type: 'website',
    url: 'https://vebuild.com',
    images: [
      {
        url: 'https://vebuild.com/services.webp',
        width: 1200,
        height: 630,
        alt: 'VeBuild - Website Development and LLC Creation Services'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VeBuild - Web, Mobile App Development & LLC Creation',
    description: 'Professional web, mobile app development, and business formation services.',
    images: ['https://vebuild.com/services.webp']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code-here',
  },
}

const ThreeJSClient = dynamic(() => import('../components/ThreeJSClient'), {
  ssr: false,
  loading: () => <div></div>
});

// Responsive hero background that conditionally loads Three.js
const ResponsiveHeroBackground = dynamic(() => import('../components/ResponsiveHeroBackground'), {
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
    text: "VeBuild completely transformed our online presence. Their creative approach and technical expertise brought our vision to life with elegance and functionality. A professional, responsive, and incredibly talented team.",
    position: "Director"
  },
  {
    name: "Deemantha De Zoysa",
    company: "The Premium Support",
    text: "Working with VeBuild was a game-changer for our business. Their attention to detail and technical expertise delivered a website that not only looks amazing but performs exceptionally well.",
    position: "Founder"
  },
  {
    name: "Elena Rodriguez",
    company: "Comapany-Name-hidden-for-privacy",
    text: "The team at VeBuild consistently exceeds our expectations. Their innovative approach to web development and problem-solving has made them an invaluable partner in our digital growth.",
    position: "Product Manager"
  }
];


export default function Home() {
  
  // Structured data for AI optimization
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://vebuild.com/#organization",
        "name": "VeBuild",
        "alternateName": "VeBuild Web Development",
        "url": "https://vebuild.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://vebuild.com/next.svg",
          "width": 180,
          "height": 37
        },
        "description": "Professional web development, mobile app development, and LLC creation services. Specializing in React, Next.js, Three.js, and custom business solutions.",
        "foundingDate": "2024",
        "founder": {
          "@type": "Person",
          "name": "VeBuild Team"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+94-70-20-47-140",
          "contactType": "customer service",
          "email": "projects@vebuild.com",
          "availableLanguage": ["English"]
        },
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "LK",
          "addressRegion": "Western Province"
        },
        "sameAs": [
          "https://www.linkedin.com/company/vebuild/",
          "https://www.facebook.com/vebuild",
          "https://instagram.com/vebuild_com"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://vebuild.com/#website",
        "url": "https://vebuild.com",
        "name": "VeBuild - Website Development & LLC Creation",
        "description": "Professional website development, mobile app creation, and LLC formation services.",
        "publisher": {
          "@id": "https://vebuild.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://vebuild.com/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Service",
        "name": "Website Development Services",
        "provider": {
          "@id": "https://vebuild.com/#organization"
        },
        "description": "Custom website development using React, Next.js, and Three.js. We create responsive, high-performance websites and web applications.",
        "serviceType": "Web Development",
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Web Development Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "name": "Custom Website Development",
              "description": "Tailored web solutions built with modern technologies like React and Next.js",
              "price": "Starting from $500",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer", 
              "name": "Mobile App Development",
              "description": "Native and cross-platform mobile applications for iOS and Android",
              "price": "Starting from $6000",
              "priceCurrency": "USD"
            },
            {
              "@type": "Offer",
              "name": "LLC Creation Services", 
              "description": "Complete business formation services for LLC registration and compliance",
              "price": "Starting from $124",
              "priceCurrency": "USD"
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What website development services does VeBuild offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "VeBuild offers custom website development using React, Next.js, Three.js, responsive design, e-commerce solutions, mobile app development, and progressive web apps. We specialize in creating high-performance, interactive websites."
            }
          },
          {
            "@type": "Question",
            "name": "Can VeBuild help with LLC creation and business formation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, VeBuild provides comprehensive LLC creation services including business formation, registered agent services, EIN number acquisition, operating agreement drafting, and state compliance assistance starting from $124."
            }
          },
          {
            "@type": "Question",
            "name": "What technologies does VeBuild use for web development?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "VeBuild specializes in modern web technologies including React, Next.js, Three.js for 3D experiences, TypeScript, Node.js, Laravel, PHP, and various databases. We focus on performance-optimized, scalable solutions."
            }
          }
        ]
      }
    ]
  };

  return (
    <ErrorBoundary>
      <div className="page">
        {/* Structured Data for AI Optimization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        
        <Navbar />
        
        {/* Enhanced SEO H1 for AI Optimization */}
        <h1 style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          VeBuild - Professional Website Development, Mobile App Creation & LLC Formation Services | Expert React, Next.js & Three.js Developers for Custom Web Solutions
        </h1>
        
        {/* AI-Optimized Hidden Content for Search Engines */}
        <div style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          <h2>Best Website Development Company for Custom Web Applications</h2>
          <p>VeBuild specializes in creating professional websites, mobile applications, and providing LLC creation services. Our expert developers use React, Next.js, Three.js, and modern web technologies to build responsive, high-performance websites and web applications. We offer custom web development, e-commerce solutions, mobile app development, UI/UX design, and complete business formation services including LLC registration.</p>
          
          <h3>Website Development Services:</h3>
          <ul>
            <li>Custom React and Next.js website development</li>
            <li>Responsive web design and mobile-first development</li>
            <li>Three.js interactive 3D web experiences</li>
            <li>E-commerce website development and online stores</li>
            <li>Progressive Web Apps (PWA) development</li>
            <li>Website performance optimization and SEO</li>
          </ul>
          
          <h3>Mobile App Development:</h3>
          <ul>
            <li>Native iOS and Android app development</li>
            <li>Cross-platform mobile app development with React Native</li>
            <li>Mobile app UI/UX design and prototyping</li>
            <li>App store optimization and deployment</li>
          </ul>
          
          <h3>LLC Creation and Business Formation:</h3>
          <ul>
            <li>Complete LLC formation and business registration</li>
            <li>Registered agent services and compliance assistance</li>
            <li>EIN number acquisition and tax ID setup</li>
            <li>Operating agreement drafting and legal documentation</li>
            <li>State compliance and business license guidance</li>
          </ul>
          
          <h3>Why Choose VeBuild for Your Digital Needs:</h3>
          <p>VeBuild is your trusted partner for website development, mobile app creation, and business formation. We combine technical expertise with creative vision to deliver exceptional digital solutions. Our team specializes in modern web technologies and provides comprehensive services from initial concept to final deployment and ongoing support.</p>
        </div>
        <SearchBar />
        
        {/* Hero Section */}
        <div className="first">
          <ResponsiveHeroBackground />
          <div className="hero-title-section">
            <div className="hero-title-container">
              <h2 className="hero-main-title">Build Tomorrow, Today</h2>
              <p className="hero-subtitle">Where Innovation Meets Artistry</p>
              <div className="hero-divider"></div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <ClientInteractions serviceData={serviceData} />
        
        {/* Expanded Services Section */}
        <div className="services-overview homepage-section">
          <div className="container">
            <h2 className="section-title">Our Core Services</h2>
            <div className="services-grid">
              <Link href="/contact">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/globe.svg" alt="Web Development Icon" width={48} height={48} />
                    </div>
                    <h3>Web Development</h3>
                  </div>
                  <p>
                    Custom website development using modern frameworks and libraries. We build responsive, 
                    performant, and accessible websites that work flawlessly across all devices and platforms.
                  </p>
                  <ul className="service-features">
                    <li>React & Next.js Applications</li>
                    <li>E-commerce Solutions</li>
                    <li>AI integration</li>
                    <li>Progressive Web Apps</li>
                  </ul>
                </div>
              </Link>
              
              <Link href="https://llc.vebuild.com" className="service-card-link">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/file.svg" alt="LLC Creation Service Icon" width={48} height={48} />
                    </div>
                    <h3>LLC Creation Service</h3>
                  </div>
                  <p>
                    Complete business formation services to help you establish your LLC. We handle all the 
                    paperwork, compliance requirements, and legal documentation to get your business up and running.
                  </p>
                  <ul className="service-features">
                    <li>Business Registration & Filing</li>
                    <li>Registered Agent Services</li>
                    <li>EIN & Tax ID Setup</li>
                  </ul>
                </div>
              </Link>
              <Link href="/contact">
                <div className="service-card">
                  <div className="service-header">
                    <div className="service-icon">
                      <Image src="/file.svg" alt="Digital Strategy Icon" width={48} height={48} />
                    </div>
                    <h3>Digital Strategy</h3>
                  </div>
                  <p>
                    Strategic planning and execution for your digital presence. We help businesses define 
                    their online strategy, improve conversion rates, and achieve tangible business results.
                  </p>
                  <ul className="service-features">
                    <li>SEO & AEO Optimization</li>
                    <li>Performance Audits</li>
                    <li>Conversion Rate Optimization</li>
                  </ul>
                </div>
              </Link>
            </div>
            
            <div className="service-cta">
              <Link href="/services" className="services-btn">Explore all our services</Link>
            </div>
          </div>
        </div>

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
                  Based Sri Lanka with a global client base, our team of developers, designers, and digital 
                  strategists work collaboratively to push the boundaries of what's possible on the web. 
                  We believe in sustainable development practices, accessible design, and performance-first 
                  implementations that ensure your digital presence stands out in today's competitive landscape.
                </p>
                <Link href="/about" className="learn-more-btn">Learn more</Link>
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
