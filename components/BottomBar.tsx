'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface BottomBarProps {
  mainSiteUrl?: string;
}

export default function BottomBar({ mainSiteUrl = '' }: BottomBarProps) {
  const currentYear = new Date().getFullYear();
  const [showModal, setShowModal] = useState(false);

  // Auto-close modal after 5 seconds
  React.useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        setShowModal(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [showModal]);

  return (
    <>
      {/* Bottom Bar */}
      <div className="footer-bottom py-4 px-6 border-t text-sm flex flex-col md:flex-row justify-between items-center text-gray-700">
        <p className="copyright">
          © {currentYear}{' '}
          <button
            onClick={() => setShowModal(true)}
            className="text-blue-600 hover:underline"
          >
            VeBuild LLC
          </button>. All rights reserved.
        </p>
        <div className="footer-bottom-links mt-2 md:mt-0 flex gap-4">
          <Link href={`${mainSiteUrl}/privacy`}>Privacy Policy</Link>
          <Link href={`${mainSiteUrl}/terms`}>Terms of Service</Link>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl relative border-2 border-gray-300 outline outline-2 outline-gray-400 outline-offset-1">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">VeBuild LLC</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Legal Business Address</h3>
                <p className="text-gray-800 leading-relaxed">
                  1209 Mountain Road Pl NE Ste R<br />
                  Albuquerque, NM 87110<br />
                  United States of America
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">Business Registration</h3>
                <p className="text-gray-700 text-sm mb-3">
                  VeBuild LLC is a legally registered business entity. You can verify our registration status through the official New Mexico business database.
                </p>
                <a
                  href="https://enterprise.sos.nm.gov/search/business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Verify Registration
                </a>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-gray-500">
                  This information is provided for transparency and legal compliance purposes.
                </p>
              </div>
            </div>
            
            <div className="flex justify-center">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
              >
                Close
              </button>
            </div>
            
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
