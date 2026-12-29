import React from 'react';
import './Hero.css';

export default function Hero() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <section id="home" className="hero-section">
      <div className="container hero-container grid-2 animate-fade-in-up">
        {/* Left column: Text Content */}
        <div className="hero-content">
          <div className="availability-badge animate-fade-in">
            <span className="status-dot"></span>
            <span className="status-text">Open to opportunities</span>
          </div>

          <div className="hero-label">
            <span>AI/ML</span>
            <span className="separator">•</span>
            <span>SOFTWARE DEVELOPMENT</span>
            <span className="separator">•</span>
            <span>WEB DEVELOPMENT</span>
          </div>

          <h1 className="hero-title">
            Building <br className="desktop-only" />
            <span className="highlight-text">intelligent solutions</span> <br />
            with code.
          </h1>

          <p className="hero-desc">
            I'm Jayanth Chowdary, a Computer Science student specializing in Artificial Intelligence and Machine Learning. I build practical applications using Python, AI/ML, web technologies, and modern backend systems.
          </p>

          <div className="hero-actions">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')} 
              className="btn btn-primary"
            >
              View My Work <span className="arrow">→</span>
            </a>
            <a 
              href="/Jayanth_Chowdary_Resume.pdf" 
              download="Jayanth_Chowdary_Resume.pdf" 
              className="btn btn-secondary"
            >
              Download Resume <span className="arrow">↓</span>
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-link hero-github-link"
            >
              GitHub <span className="external-arrow">↗</span>
            </a>
          </div>
        </div>


      </div>
    </section>
  );
}
