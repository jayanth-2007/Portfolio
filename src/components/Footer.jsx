import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-left">
            <a href="#home" onClick={scrollToTop} className="footer-logo">
              JAYANTH<span className="dot">.</span>
            </a>
            <p className="footer-tagline">Building. Learning. Creating.</p>
          </div>

          <div className="footer-right">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/jayanth-chowdary-mannne-0244a533a" target="_blank" rel="noopener noreferrer" className="footer-link">
              LinkedIn
            </a>
            <a href="mailto:mannejayanth7@gmail.com" className="footer-link">
              Email
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; 2026 Jayanth Chowdary. All rights reserved.
          </p>
          <a href="#home" onClick={scrollToTop} className="scroll-top-btn">
            Back to Top <span className="arrow-up">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
