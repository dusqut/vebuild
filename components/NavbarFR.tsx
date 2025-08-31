'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import SearchBarFR from './SearchBarFR';
import LanguageSwitcher from './LanguageSwitcher';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  keywords: string[];
  url: string;
  category: string;
}

export default function NavbarFR() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState<ServiceItem[]>([]);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLLIElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  // All available services with search keywords (French)
  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Développement Web Sur Mesure",
      description: "Solutions web personnalisées avec technologies modernes",
      keywords: ["web", "développement", "sur mesure", "react", "nextjs", "javascript", "php", "laravel", "site web", "programmation"],
      url: "/fr/services#custom-web-development",
      category: "Développement"
    },
    {
      id: 2,
      title: "Solutions E-commerce",
      description: "Développement complet de boutiques en ligne",
      keywords: ["ecommerce", "e-commerce", "boutique en ligne", "shopping", "panier", "paiement", "shopify", "magasin", "marketplace"],
      url: "/fr/services#e-commerce-solutions",
      category: "Développement"
    },
    {
      id: 3,
      title: "Développement d'Applications Mobiles",
      description: "Applications mobiles natives et multiplateformes",
      keywords: ["mobile", "application", "ios", "android", "react native", "flutter", "pwa", "application web progressive"],
      url: "/fr/services#mobile-app-development",
      category: "Développement"
    },
    {
      id: 4,
      title: "Design UI/UX",
      description: "Solutions de design centrées sur l'utilisateur",
      keywords: ["ui", "ux", "design", "interface utilisateur", "expérience utilisateur", "figma", "wireframe", "prototype", "branding"],
      url: "/fr/services#uiux-design",
      category: "Design"
    },
    {
      id: 5,
      title: "SEO & Marketing Digital",
      description: "Stratégies complètes de marketing digital",
      keywords: ["seo", "marketing digital", "moteur de recherche", "optimisation", "google ads", "réseaux sociaux", "analytics"],
      url: "/fr/services#seo--digital-marketing",
      category: "Marketing"
    },
    {
      id: 6,
      title: "Cloud & DevOps",
      description: "Solutions d'infrastructure cloud évolutives",
      keywords: ["cloud", "devops", "aws", "google cloud", "docker", "déploiement", "infrastructure", "serveur"],
      url: "/fr/services#cloud--devops",
      category: "Infrastructure"
    },
    {
      id: 7,
      title: "Services de Création de LLC",
      description: "Services complets de formation d'entreprise",
      keywords: ["llc", "formation d'entreprise", "juridique", "société", "enregistrement", "ein", "licence commerciale"],
      url: "/fr/llc",
      category: "Entreprise"
    },
    {
      id: 8,
      title: "Optimisation de Profil LinkedIn",
      description: "Consultation d'expert pour transformer votre profil LinkedIn",
      keywords: ["linkedin", "profil", "optimisation", "recrutement", "emploi", "carrière", "réseau professionnel", "cv"],
      url: "/fr/services/linkedin-optimization",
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

  // Get main services for dropdown (exclude business services)
  const mainServices = services.filter(service => service.category !== 'Entreprise');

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
        <Link href="/fr" className="navbar-logo">
          <div className="navbar-logo-content">
            <span className="logo-text">VeBuild</span>
          </div>
          <span className="logo-tagline">Technologie et Affaires, Simplifiées</span>
        </Link>

        {/* Language Switcher - positioned separately from logo link */}
        <div className="navbar-language-switcher">
          <LanguageSwitcher />
        </div>

        {/* Desktop Search Bar - appears in center when scrolled */}
        {isScrolled && (
          <>
            {/* Desktop Search */}
            <div className="navbar-search-center desktop-search" ref={searchRef}>
              <div className="navbar-search-input-wrapper">
                <FaSearch className="navbar-search-input-icon" />
                <input
                  type="text"
                  placeholder="Rechercher des services..."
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
                        {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} trouvé{filteredServices.length !== 1 ? 's' : ''}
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
                      <div className="navbar-search-no-results-message">Aucun service trouvé pour "{searchQuery}"</div>
                      <div className="navbar-search-suggestions">
                        Essayez: développement web, e-commerce, application mobile, UI/UX, SEO, cloud, ou LLC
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
            <li><Link href="/fr/about">À propos</Link></li>
            <li
              ref={servicesRef}
              className="services-dropdown-container"
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
            >
              <Link href="/fr/services" className="services-link">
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
                        href="/fr/services"
                        className="view-all-services"
                        onClick={() => setShowServicesDropdown(false)}
                      >
                        Voir tous les services →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li><Link href="/fr/contact" className="contact-btn">Contact</Link></li>
          </ul>

          {/* Mobile Search Icon - appears when scrolled */}
          {isScrolled && (
            <div className="mobile-search-container">
              <button
                onClick={toggleMobileSearch}
                className={`mobile-search-icon ${showMobileSearch ? 'active' : ''}`}
                aria-label="Rechercher des services"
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
              aria-label="Fermer la recherche"
            >
              <FaTimes />
            </button>
            <SearchBarFR forceVisible={true} onClose={toggleMobileSearch} />
          </div>
        )}
      </div>
    </nav>
  );
}
