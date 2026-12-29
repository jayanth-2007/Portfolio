import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="navbar-logo">
          JAYANTH<span className="dot">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="nav-link">Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="nav-link">About</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="nav-link">Skills</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className="nav-link">Projects</a>
          <a href="#experience" onClick={(e) => handleNavClick(e, 'experience')} className="nav-link">Experience</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="nav-link">Contact</a>
        </div>

        <div className="navbar-right">
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="btn btn-navbar">
            Let's Talk <span className="arrow">→</span>
          </a>

          {/* Hamburger Menu Toggle */}
          <button 
            className={`hamburger ${mobileMenuOpen ? 'hamburger-active' : ''}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'mobile-nav-active' : ''}`}>
        <div className="mobile-nav-links">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="mobile-nav-link">Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="mobile-nav-link">About</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="mobile-nav-link">Skills</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className="mobile-nav-link">Projects</a>
          <a href="#experience" onClick={(e) => handleNavClick(e, 'experience')} className="mobile-nav-link">Experience</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="mobile-nav-link">Contact</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="btn btn-primary btn-mobile-talk">
            Let's Talk <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
