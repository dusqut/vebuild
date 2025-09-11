'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPageClient() {
  const [selectedTeamMember, setSelectedTeamMember] = useState<number | null>(null);

  const teamMembers = [
    {
      name: "Ravindu Dushmantha",
      role: "Lead Full-Stack Developer and Sales Manager",
      bio: "Specializes in React, Node.js, and cloud architecture. 4+ years of experience building scalable web applications.",
      image: "/team/ravindu.webp",
      skills: ["React", "Node.js", "AWS", "TypeScript","Client Relations"]
    },
    {
      name: "Chanaka Karunarathne",
      role: "Project Manager",
      bio: "Ensures smooth project delivery and client communication. Agile certified with experience managing complex web projects.",
      image: "/team/chanaka.webp",
      skills: ["Agile", "Project Management", "Strategy"]
    },
    {
      name: "Waruna Priyadarshana",
      role: "Business Development Manager",
      bio: "Experienced in driving business growth and building strategic partnerships. Skilled in market analysis and Amazon E-commerce strategies.",
      image: "/team/waruna.webp",
      skills: ["Business Development", "Strategic Partnerships", "Market Analysis", "Amazon E-commerce"]
    },
    {
      name: "Thilini Galagamage",
      role: "UI/UX Design Director",
      bio: "Creative visionary with expertise in user-centered design and modern web interfaces. Award-winning designer with 4+ years experience.",
      image: "/team/thilini.webp",
      skills: ["Figma", "Sketch", "Prototyping", "User Research"]
    },
    {
      name: "Nuwan Chathuranga",
      role: "Front End & Mobile App Engineer",
      bio: "Frontend specialist focused on creating responsive and interactive user interfaces. Expert in modern JavaScript frameworks and mobile-first design.",
      image: "/team/nuwan.webp",
      skills: ["React", "React Native", "CSS/SCSS", "Responsive Design", "Flutter"]
    },
    
  ];

  const digitalSolutions = [
    {
      icon: "🌐",
      title: "Custom Web Development",
      description: "Tailored websites and web applications built with modern frameworks and best practices."
    },
    {
      icon: "🤖",
      title: "AI Integration",
      description: "Intelligent solutions that leverage AI for enhanced user experiences and automation."
    },
    {
      icon: "🛒",
      title: "E-commerce Solutions",
      description: "Complete online stores with secure payment processing and inventory management."
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Speed optimization and SEO enhancement to improve user experience and search rankings."
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description: "Ongoing technical support, updates, and maintenance to keep your website running smoothly."
    },
    {
      icon: "☁️",
      title: "Cloud Integration",
      description: "Modern cloud solutions for scalability, security, and optimal performance worldwide."
    }
  ];

  return (
    <div className="about-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="hero-content"
          >
            
            <p className="hero-subtitle">
              Transforming ideas into exceptional digital experiences since 2023
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="about-hero-stats"
          >
            <div className="stat">
              <div className="stat-number">35+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">2+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="section-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="story-content"
            >
              <h2 className="section-title">Our Story</h2>
              <p className="story-text">
                Founded in 2023, VeBuild emerged from a simple belief: every business deserves 
                a powerful digital presence that drives real results. What started as a small team 
                of passionate developers has grown into a full-service web development agency 
                trusted by businesses worldwide.
              </p>
              <p className="story-text">
                We've successfully delivered over 10 projects, ranging from simple business 
                websites to complex e-commerce platforms and custom web applications. Our commitment 
                to quality, innovation, and client success has made us a preferred partner for 
                businesses looking to establish or enhance their online presence.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="story-image"
            >              <div className="story-image">
                <img 
                  src="/services.webp" 
                  alt="Our services" 
                  style={styles.fullWidthImage}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="our-values">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </motion.div>
          
          <div className="values-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="value-card"
            >
              <div className="value-icon">💡</div>
              <h3 className="value-title">Innovation</h3>
              <p className="value-description">
                We stay ahead of technology trends to deliver cutting-edge solutions
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="value-card"
            >
              <div className="value-icon">🎯</div>
              <h3 className="value-title">Quality</h3>
              <p className="value-description">
                Every project receives our meticulous attention to detail and quality assurance
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="value-card"
            >
              <div className="value-icon">🤝</div>
              <h3 className="value-title">Partnership</h3>
              <p className="value-description">
                We work as an extension of your team, committed to your success
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="value-card"
            >
              <div className="value-icon">⚡</div>
              <h3 className="value-title">Excellence</h3>
              <p className="value-description">
                We strive for excellence in every aspect of our work and client relationships
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Why Choose VeBuild?</h2>
            <p className="section-subtitle">
              Discover what sets us apart in the web development industry
            </p>
          </motion.div>
          
          <div className="features-grid">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Proven Track Record</h3>
              <p className="feature-description">
                Over 35+ successful projects with a 100% client satisfaction rate
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Fast Delivery</h3>
              <p className="feature-description">
                Efficient development process with typical project completion in 2-6 weeks
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">💻</div>
              <h3 className="feature-title">Modern Technology</h3>
              <p className="feature-description">
                Latest frameworks and tools ensuring future-proof, scalable solutions
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Security First</h3>
              <p className="feature-description">
                Built-in security measures and best practices to protect your business
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Mobile-First Design</h3>
              <p className="feature-description">
                Responsive designs that work perfectly on all devices and screen sizes
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
              className="feature-card"
            >
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">SEO Optimized</h3>
              <p className="feature-description">
                Built with SEO best practices to help your business rank higher in search results
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital Solutions Section */}
      <section className="digital-solutions">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Our Digital Solutions</h2>
            <p className="section-subtitle">
              Comprehensive services to meet all your web development needs
            </p>
          </motion.div>
          
          <div className="solutions-grid">
            {digitalSolutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="solution-card"
              >
                <div className="solution-header">
                  <div className="solution-icon">{solution.icon}</div>
                  <h3 className="solution-title">{solution.title}</h3>
                </div>
                <p className="solution-description">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>      
      {/* Our Team Section */}
      <section className="our-team" id="team">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Our Team</h2>
            <p className="section-subtitle">
              Meet the talented professionals behind VeBuild's success
            </p>
          </motion.div>
          
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="team-card"
                onClick={() => setSelectedTeamMember(selectedTeamMember === index ? null : index)}
              >                <div className="team-image">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="team-image-photo"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <div className="team-image-placeholder hidden">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  {selectedTeamMember === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="team-details"
                    >
                      <p className="team-bio">{member.bio}</p>
                      <div className="team-skills">
                        {member.skills.map((skill, skillIndex) => (
                          <span key={skillIndex} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>        </div>
      </section>      
      {/* Our Process Section */}
      <section className="our-process" id="process">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle">
              A proven methodology that ensures successful project delivery
            </p>
          </motion.div>
          
          <div className="process-timeline">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="process-step"
            >
              <div className="process-number">01</div>
              <div className="process-content">
                <h3 className="process-title">Discovery&nbsp;&amp; Planning</h3>
                <p className="process-description">
                  We start by understanding your business goals, target audience, and project requirements 
                  through detailed consultations and research.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="process-step reverse"
            >
              <div className="process-number">02</div>
              <div className="process-content">
                <h3 className="process-title">Design&nbsp;&amp; Prototyping</h3>
                <p className="process-description">
                  Our design team creates wireframes, mockups, and interactive prototypes to visualize 
                  your project before development begins.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="process-step"
            >
              <div className="process-number">03</div>
              <div className="process-content">
                <h3 className="process-title">Development &amp;&nbsp;Testing</h3>
                <p className="process-description">
                  We build your solution using the latest technologies, with continuous testing and 
                  quality assurance throughout the development cycle.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="process-step reverse"
            >
              <div className="process-number">04</div>
              <div className="process-content">
                <h3 className="process-title">Launch&nbsp;&amp;&nbsp;Support</h3>
                <p className="process-description">
                  After thorough testing and your approval, we launch your project and provide ongoing 
                  support and maintenance to ensure optimal performance.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer Service Section */}
      <section className="customer-service-excellence">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Customer Service Excellence</h2>
            <p className="section-subtitle">
              Exceptional support that exceeds expectations and builds lasting partnerships
            </p>
          </motion.div>
          
          {/* Service Promise Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="service-promise-banner"
          >
            <div className="promise-content">
              <h3>Our Service Promise</h3>
              <p>
                At VeBuild, exceptional customer service isn't just a promise—it's our commitment. 
                We believe that great projects are built on great relationships, and we're dedicated 
                to providing support that exceeds your expectations.
              </p>
            </div>
          </motion.div>
          
          {/* Service Features Grid */}
          <div className="service-excellence-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="service-card"
            >
              <div className="service-card-icon">🕐</div>
              <h4 className="service-card-title">24/7 Support</h4>
              <p className="service-card-description">
                Round-the-clock assistance for critical issues. Our team is always ready to help when you need us most.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">24/7</span>
                <span className="card-stat-label">Availability</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="service-card"
            >
              <div className="service-card-icon">⚡</div>
              <h4 className="service-card-title">Rapid Response</h4>
              <p className="service-card-description">
                Lightning-fast response times ensure your business never misses a beat. We prioritize urgent matters.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">&lt; 2h</span>
                <span className="card-stat-label">Response Time</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="service-card"
            >
              <div className="service-card-icon">👥</div>
              <h4 className="service-card-title">Dedicated Team</h4>
              <p className="service-card-description">
                Your assigned project manager provides personalized service and becomes your trusted partner.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">100%</span>
                <span className="card-stat-label">Satisfaction</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="service-card"
            >
              <div className="service-card-icon">🎯</div>
              <h4 className="service-card-title">Quality Assurance</h4>
              <p className="service-card-description">
                Rigorous testing and quality checks ensure every project meets our high standards and your expectations.
              </p>
              <div className="service-card-stat">
                <span className="card-stat-number">100%</span>
                <span className="card-stat-label">Quality Rate</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="about-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <h2 className="cta-title">Ready to Build Something Amazing?</h2>
            <p className="cta-subtitle">
              Let's discuss your project and create a digital solution that drives results for your business.
            </p>
            <div className="cta-buttons">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Start Your Project
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Get Free Quote
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Styling for the services image
const styles = {
  fullWidthImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as 'cover',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  }
};
