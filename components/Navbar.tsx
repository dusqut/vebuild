'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import SearchBar from './SearchBar';
import LanguageSwitcher from './LanguageSwitcher';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  keywords: string[];
  url: string;
  category: string;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState<ServiceItem[]>([]);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLLIElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  // All available services with search keywords
  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Custom Web Development",
      description: "Tailored web solutions with modern technologies",
      keywords: ["web", "development", "custom", "react", "nextjs", "javascript", "php", "laravel", "website", "coding"],
      url: "/services#custom-web-development",
      category: "Development"
    },
    {
      id: 2,
      title: "E-commerce Solutions",
      description: "Complete online store development",
      keywords: ["ecommerce", "e-commerce", "online store", "shopping", "cart", "payment", "shopify", "store", "marketplace"],
      url: "/services#e-commerce-solutions",
      category: "Development"
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
      keywords: ["mobile", "app", "ios", "android", "react native", "flutter", "pwa", "progressive web app"],
      url: "/services#mobile-app-development",
      category: "Development"
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "User-centered design solutions",
      keywords: ["ui", "ux", "design", "user interface", "user experience", "figma", "wireframe", "prototype", "branding"],
      url: "/services#uiux-design",
      category: "Design"
    },
    {
      id: 5,
      title: "SEO & Digital Marketing",
      description: "Comprehensive digital marketing strategies",
      keywords: ["seo", "digital marketing", "search engine", "optimization", "google ads", "social media", "analytics"],
      url: "/services#seo--digital-marketing",
      category: "Marketing"
    },
    {
      id: 6,
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure solutions",
      keywords: ["cloud", "devops", "aws", "google cloud", "docker", "deployment", "infrastructure", "server"],
      url: "/services#cloud--devops",
      category: "Infrastructure"
    },
    {
      id: 7,
      title: "LLC Creation Services",
      description: "Complete business formation services",
      keywords: ["llc", "business formation", "legal", "company", "registration", "ein", "business license"],
      url: "/llc",
      category: "Business"
    },
    {
      id: 8,
      title: "LinkedIn Profile Optimization",
      description: "Expert consultation to transform your LinkedIn profile",
      keywords: ["linkedin", "profile", "optimization", "recruitment", "job", "career", "networking", "resume"],
      url: "/services/linkedin-optimization",
      category: "Marketing"
    }
  ];

  // Handle scroll to show/hide search icon
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Detect tablet screen size
  useEffect(() => {
    const checkTablet = () => {
      const width = window.innerWidth;
      setIsTablet(width >= 768 && width < 1024);
    };

    checkTablet();
    window.addEventListener('resize', checkTablet);
    return () => window.removeEventListener('resize', checkTablet);
  }, []);

  // Handle escape key to close mobile search
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showMobileSearch) {
        setShowMobileSearch(false);
      }
    };

    if (showMobileSearch) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [showMobileSearch]);

  // Filter services based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredServices([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = services.filter(service => 
      service.title.toLowerCase().includes(query) ||
      service.description.toLowerCase().includes(query) ||
      service.keywords.some(keyword => keyword.toLowerCase().includes(query)) ||
      service.category.toLowerCase().includes(query)
    );

    setFilteredServices(filtered);
  }, [searchQuery]);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchQuery('');
        setShowMobileSearch(false);
      }
      // Close services dropdown when clicking outside
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setShowServicesDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleServiceClick = (service: ServiceItem) => {
    setSearchQuery('');
    setShowMobileSearch(false);
    setShowServicesDropdown(false);
    router.push(service.url);
  };

  // Get main services for dropdown (exclude LLC services)
  const mainServices = services.filter(service => service.category !== 'Business');

  const clearSearch = () => {
    setSearchQuery('');
  };

  const toggleMobileSearch = () => {
    setShowMobileSearch(!showMobileSearch);
    if (showMobileSearch) {
      setSearchQuery('');
    }
  };

  // Handle services dropdown with delay
  const handleServicesMouseEnter = () => {
    // Clear any existing timeout
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setShowServicesDropdown(true);
  };

  const handleServicesMouseLeave = () => {
    // Set timeout for 0.5 seconds delay
    dropdownTimeoutRef.current = setTimeout(() => {
      setShowServicesDropdown(false);
    }, 300);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          <div className="navbar-logo-content">
            <span className="logo-text">VeBuild</span>
          </div>
          <span className="logo-tagline">Tech & Business, Simplified</span>
        </Link>

        {/* Language Switcher - positioned separately from logo link */}
        <div className="navbar-language-switcher">
          <LanguageSwitcher />
        </div>
        
        {/* Desktop Search Bar - appears in center when scrolled */}
        {isScrolled && (
          <>
            {/* Desktop Search */}
            <div 
              className={`navbar-search-center desktop-search ${isTablet ? 'tablet-search' : ''}`} 
              ref={searchRef}
            >
              <div className="navbar-search-input-wrapper">
                <FaSearch className="navbar-search-input-icon" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="navbar-search-input"
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={clearSearch} className="navbar-search-clear">
                    <FaTimes />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              {searchQuery && (
                <div className="navbar-search-results-dropdown">
                  {filteredServices.length > 0 ? (
                    <>
                      <div className="navbar-search-results-header">
                        Found {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
                      </div>
                      {filteredServices.map((service) => (
                        <div
                          key={service.id}
                          className="navbar-search-result-item"
                          onClick={() => handleServiceClick(service)}
                        >
                          <div className="navbar-search-result-title">{service.title}</div>
                          <div className="navbar-search-result-description">{service.description}</div>
                          <div className="navbar-search-result-category">{service.category}</div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="navbar-search-no-results">
                      <div className="navbar-search-no-results-message">No services found for "{searchQuery}"</div>
                      <div className="navbar-search-suggestions">
                        Try: web development, e-commerce, mobile app, UI/UX, SEO, cloud, or LLC
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}

        <div className="navbar-right">
          <ul className="nav-links">
            {!(isScrolled && isTablet) && <li><Link href="/about">About</Link></li>}
            <li 
              ref={servicesRef}
              className="services-dropdown-container"
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
            >
              <Link href="/services" className="services-link">
                Services
                <svg 
                  className={`dropdown-arrow ${showServicesDropdown ? 'rotated' : ''}`}
                  width="12" 
                  height="8" 
                  viewBox="0 0 12 8" 
                  fill="none"
                >
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              
              {/* Services Dropdown - Desktop Only */}
              {showServicesDropdown && (
                <div className="services-dropdown">
                  <div className="services-dropdown-content">
                    <div className="services-dropdown-grid">
                      {mainServices.map((service) => (
                        <Link
                          key={service.id}
                          href={service.url}
                          className="service-dropdown-item"
                          onClick={() => setShowServicesDropdown(false)}
                        >
                          <div className="service-item-content">
                            <h4>{service.title}</h4>
                            <p>{service.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="services-dropdown-footer">
                      <Link 
                        href="/services" 
                        className="view-all-services"
                        onClick={() => setShowServicesDropdown(false)}
                      >
                        View All Services →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li><Link href="/contact" className="contact-btn">Contact Us</Link></li>
          </ul>

          {/* Mobile Search Icon - appears when scrolled */}
          {isScrolled && (
            <div className="mobile-search-container">
              <button
                onClick={toggleMobileSearch}
                className={`mobile-search-icon ${showMobileSearch ? 'active' : ''}`}
                aria-label="Search services"
              >
                {showMobileSearch ? <FaTimes /> : <FaSearch />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Search Bar - appears when mobile search icon is clicked */}
        {isScrolled && showMobileSearch && (
          <div 
            className="mobile-search-overlay"
            onClick={(e) => {
              // Close when clicking on the overlay background
              if (e.target === e.currentTarget) {
                toggleMobileSearch();
              }
            }}
          >
            <button 
              onClick={toggleMobileSearch}
              className="mobile-search-overlay-close"
              aria-label="Close search"
            >
              <FaTimes />
            </button>
            <SearchBar forceVisible={true} onClose={toggleMobileSearch} />
          </div>
        )}
      </div>
    </nav>
  );
}
