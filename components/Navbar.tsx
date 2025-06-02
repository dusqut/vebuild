import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#" className="navbar-logo">
          <span className="logo-text">VeBuild</span>
          <span className="logo-tagline">Web Development Services</span>
        </a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Portfolio</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact" className="contact-btn">Contact Us</a></li>
        </ul>
      </div>
    </nav>
  );
}
