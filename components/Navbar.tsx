import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          <span className="logo-text">VeBuild</span>
          <span className="logo-tagline">Web Development Services</span>
        </Link>        <ul className="nav-links">
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/contact" className="contact-btn">Contact Us</Link></li>
        </ul>
      </div>
    </nav>
  );
}
