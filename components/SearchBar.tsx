'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  keywords: string[];
  url: string;
  category: string;
}

interface SearchBarProps {
  forceVisible?: boolean;
  onClose?: () => void;
}

const SearchBar = ({ forceVisible = false, onClose }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [filteredServices, setFilteredServices] = useState<ServiceItem[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Handle scroll to hide search bar (unless forced to be visible)
  useEffect(() => {
    if (forceVisible) return; // Skip scroll detection if forced visible
    
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [forceVisible]);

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
      description: "Transform your LinkedIn profile into a job magnet",
      keywords: ["linkedin", "profile", "optimization", "job search", "career", "resume", "professional", "recruiting", "networking"],
      url: "/services/linkedin-optimization",
      category: "Career"
    },
    {
      id: 9,
      title: "Technical Consultation",
      description: "One-on-one expert technical consulting and project advisory",
      keywords: ["consultation", "consulting", "advice", "advisory", "strategy", "architecture", "mentorship", "guidance"],
      url: "/services/consultation",
      category: "Consulting"
    }
  ];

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

  // Auto-focus and open when forced visible (mobile overlay)
  useEffect(() => {
    if (forceVisible) {
      setIsOpen(true);
      // Small delay to ensure the input is rendered
      setTimeout(() => {
        const input = searchRef.current?.querySelector('input');
        if (input) {
          input.focus();
        }
      }, 100);
    }
  }, [forceVisible]);

  // Close search dropdown when clicking outside (but not when forceVisible)
  useEffect(() => {
    if (forceVisible) return; // Skip click-outside detection when forced visible
    
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [forceVisible]);

  const handleServiceClick = (service: ServiceItem) => {
    setSearchQuery('');
    setIsOpen(false);
    router.push(service.url);
    onClose?.(); // Close the mobile overlay if provided
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsOpen(false);
  };

  return (
    <>
      {(forceVisible || !isScrolled) && (
        <div 
          className="search-bar-container" 
          ref={searchRef}
          onClick={(e) => {
            // Prevent event bubbling when forceVisible (mobile overlay)
            if (forceVisible) {
              e.stopPropagation();
            }
          }}
        >
          <div className="search-bar">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search services (e.g., Web Development, LLC, SEO...)"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                className="search-input"
              />
              {searchQuery && (
                <button onClick={clearSearch} className="clear-button">
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {isOpen && searchQuery && (
            <div className="search-dropdown">
              {filteredServices.length > 0 ? (
                <div className="search-results">
                  <div className="results-header">
                    Found {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
                  </div>
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      className="search-result-item"
                      onClick={() => handleServiceClick(service)}
                    >
                      <div className="result-content">
                        <div className="result-title">{service.title}</div>
                        <div className="result-description">{service.description}</div>
                        <div className="result-category">{service.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <div className="no-results-message">No services found for "{searchQuery}"</div>
                  <div className="suggestions">
                    Try searching for: web development, e-commerce, mobile app, UI/UX, SEO, cloud, LLC, LinkedIn, or travel
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SearchBar;
