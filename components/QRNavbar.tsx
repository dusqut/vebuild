'use client';

import Link from 'next/link';
import { useState } from 'react';

const QRNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const mainSiteUrl = 'https://vebuild.com';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href={mainSiteUrl} className="navbar-logo">
          <span className="logo-text">VeBuild</span>
          <span className="logo-tagline">Tech & Business, Simplified</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-links hidden md:flex">
          <li><Link href={`${mainSiteUrl}/about`}>About</Link></li>
          <li><Link href={`${mainSiteUrl}/services`}>Services</Link></li>
          <li><Link href={`${mainSiteUrl}/contact`} className="contact-btn">Contact Us</Link></li>
        </ul>

        
      </div>

      
    </nav>
  );
};

export default QRNavbar;
