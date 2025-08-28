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

const SearchBarFR = ({ forceVisible = false, onClose }: SearchBarProps) => {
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

  // All available services with search keywords (French)
  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Développement Web Personnalisé",
      description: "Solutions web sur mesure avec technologies modernes",
      keywords: ["web", "développement", "personnalisé", "react", "nextjs", "javascript", "php", "laravel", "site web", "programmation"],
      url: "/services#custom-web-development",
      category: "Développement"
    },
    {
      id: 2,
      title: "Solutions E-commerce",
      description: "Développement complet de boutiques en ligne",
      keywords: ["ecommerce", "e-commerce", "boutique en ligne", "shopping", "panier", "paiement", "shopify", "magasin", "marché"],
      url: "/services#e-commerce-solutions",
      category: "Développement"
    },
    {
      id: 3,
      title: "Développement d'Applications Mobiles",
      description: "Applications mobiles natives et multiplateformes",
      keywords: ["mobile", "application", "ios", "android", "react native", "flutter", "pwa", "application web progressive"],
      url: "/services#mobile-app-development",
      category: "Développement"
    },
    {
      id: 4,
      title: "Design UI/UX",
      description: "Solutions de conception centrées sur l'utilisateur",
      keywords: ["ui", "ux", "design", "interface utilisateur", "expérience utilisateur", "figma", "wireframe", "prototype", "marque"],
      url: "/services#uiux-design",
      category: "Design"
    },
    {
      id: 5,
      title: "SEO & Marketing Digital",
      description: "Stratégies complètes de marketing digital",
      keywords: ["seo", "marketing digital", "moteur de recherche", "optimisation", "google ads", "réseaux sociaux", "analytics"],
      url: "/services#seo--digital-marketing",
      category: "Marketing"
    },
    {
      id: 6,
      title: "Cloud & DevOps",
      description: "Solutions d'infrastructure cloud évolutive",
      keywords: ["cloud", "devops", "aws", "google cloud", "docker", "déploiement", "infrastructure", "serveur"],
      url: "/services#cloud--devops",
      category: "Infrastructure"
    },
    {
      id: 7,
      title: "Services de Création de LLC",
      description: "Services complets de formation d'entreprise",
      keywords: ["llc", "formation d'entreprise", "juridique", "société", "enregistrement", "ein", "licence d'entreprise"],
      url: "/llc",
      category: "Entreprise"
    },
    {
      id: 8,
      title: "Optimisation de Profil LinkedIn",
      description: "Transformez votre profil LinkedIn en aimant à emplois",
      keywords: ["linkedin", "profil", "optimisation", "recherche d'emploi", "carrière", "cv", "professionnel", "recrutement", "réseautage"],
      url: "/services/linkedin-optimization",
      category: "Carrière"
    },
    {
      id: 9,
      title: "Planification d'Itinéraires de Voyage",
      description: "Services complets de planification de voyage via Jetsera",
      keywords: ["voyage", "trajet", "vacances", "itinéraire", "planification", "destination", "congé", "jetsera", "tourisme"],
      url: "https://jetsera.com",
      category: "Voyage"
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
                placeholder="Rechercher des services (ex.: Développement Web, LLC, SEO...)"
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
                    {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} trouvé{filteredServices.length !== 1 ? 's' : ''}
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
                  <div className="no-results-message">Aucun service trouvé pour "{searchQuery}"</div>
                  <div className="suggestions">
                    Essayez de rechercher: développement web, e-commerce, application mobile, UI/UX, SEO, cloud, LLC, LinkedIn, ou voyage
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

export default SearchBarFR;
