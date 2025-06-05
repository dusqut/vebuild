'use client';

import React from 'react';
import Link from 'next/link';

export default function SpeedNavbar() {  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-b border-gray-800/50 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 md:py-8 mt-2 sm:mt-4">
        <div className="flex items-center justify-between">
          {/* Logo Section - with spacer to push it right */}
          <div className="flex items-center">
            <div className="hidden md:block w-32 h-14"></div> {/* Spacer - hidden on mobile */}
            <a href="https://vebuild.com" className="flex items-center text-white hover:text-blue-400 transition-colors">
                <div className="flex items-center gap-x-2 sm:gap-x-4">
                    <span className="text-lg sm:text-xl font-bold text-blue-400">VeBuild</span>
                    <span className="text-gray-400 text-base sm:text-lg">|</span>
                    <span className="text-sm sm:text-lg font-medium">Internet Speed Test</span>
                </div>
            </a>

          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <a 
              href="https://vebuild.com" 
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-gray-800/50"
            >
              Main Site
            </a>
            <a 
              href="https://vebuild.com/about" 
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-gray-800/50"
            >
              About
            </a>
            <a 
              href="https://vebuild.com/services" 
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-gray-800/50"
            >
              Services
            </a>
            <a 
              href="https://vebuild.com/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
            >
              Contact
            </a>
          </div>          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <div className="flex items-center space-x-2">
              <a 
                href="https://vebuild.com/about" 
                className="text-gray-300 hover:text-white transition-colors px-2 py-1.5 rounded text-xs"
              >
                About
              </a>
              <a 
                href="https://vebuild.com" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded transition-colors font-medium text-xs"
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
