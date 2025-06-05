'use client';

import React from 'react';
import Link from 'next/link';

export default function SpeedNavbar() {  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-b border-gray-800/50 z-50 safe-area-top">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-6 sm:py-8 md:py-10 mt-3 sm:mt-5">
        <div className="flex items-center justify-between">
          {/* Logo Section - with spacer to push it right */}
          <div className="flex items-left">
            <div className="hidden sm:block w-32 h-14"></div> {/* Spacer - hidden on mobile */}
            <a href="https://vebuild.com" className="flex items-center text-white hover:text-blue-400 transition-colors">
              <div className="flex items-left gap-x-4">
                <span className="text-xl sm:text-lg font-medium">Internet Speed Test</span>
              </div>
            </a>

          </div>

            {/* Mobile Menu Button */}
          <div className="md:hidden">
            <div className="flex items-center space-x-2">
              <a 
                href="https://vebuild.com" 
                className="text-white px-3 py-1.5 rounded transition-colors font-medium text-xs"
              >
                Main Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
