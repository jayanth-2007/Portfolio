import React from 'react';
import './ResumeCTA.css';

export default function ResumeCTA() {
  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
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
    <section className="resume-cta-section">
      <div className="container">
        <div className="cta-card glass-panel animate-fade-in-up">
          <div className="cta-content">
            <h2 className="cta-title">Want to know more about my work?</h2>
            <p className="cta-desc">
              Take a closer look at my experience, technical skills, projects, and education. You can download my complete CV as a single PDF.
            </p>
          </div>
          <div className="cta-actions">
            <a 
              href="/Jayanth_Chowdary_Resume.pdf" 
              download="Jayanth_Chowdary_Resume.pdf" 
              className="btn btn-primary cta-btn"
            >
              Download Resume <span className="arrow">↓</span>
            </a>
            <a 
              href="#contact" 
              onClick={scrollToContact} 
              className="btn btn-secondary cta-btn"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
