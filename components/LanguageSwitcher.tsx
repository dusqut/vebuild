'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const [currentLanguage, setCurrentLanguage] = useState<'EN' | 'FR'>('EN');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Update current language based on pathname
    setCurrentLanguage(pathname.startsWith('/fr') ? 'FR' : 'EN');
  }, [pathname]);

  // Close dropdown when clicking outside
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setShowDropdown(false);
    }
  }, []);

  useEffect(() => {
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDropdown, handleClickOutside]);

  const switchToLanguage = useCallback((language: 'EN' | 'FR') => {
    if (typeof window === 'undefined') return;

    const currentPath = pathname;
    const isCurrentlyFrench = currentPath.startsWith('/fr');

    if (language === 'EN' && isCurrentlyFrench) {
      const englishPath = currentPath.replace('/fr', '') || '/';
      router.push(englishPath);
    } else if (language === 'FR' && !isCurrentlyFrench) {
      const frenchPath = '/fr' + (currentPath === '/' ? '' : currentPath);
      window.location.href = frenchPath;
    }

    setShowDropdown(false);
  }, [pathname, currentLanguage, router]);

  const toggleDropdown = useCallback(() => {
    setShowDropdown(prev => !prev);
  }, []);

  return (
    <div className="language-switcher-container" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="language-switcher"
        title="Select Language"
      >
        {currentLanguage}
        <svg
          className={`dropdown-arrow ${showDropdown ? 'rotated' : ''}`}
          width="8"
          height="6"
          viewBox="0 0 8 6"
          fill="none"
        >
          <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {showDropdown && (
        <div className="language-dropdown">
          <button
            onClick={() => switchToLanguage('EN')}
            className={`language-option ${currentLanguage === 'EN' ? 'active' : ''}`}
          >
            🇺🇸 English
          </button>
          <button
            onClick={() => switchToLanguage('FR')}
            className={`language-option ${currentLanguage === 'FR' ? 'active' : ''}`}
          >
            🇫🇷 Français
          </button>
        </div>
      )}
    </div>
  );
}