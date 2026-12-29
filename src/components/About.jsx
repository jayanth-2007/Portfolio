import React, { useState } from 'react';
import './About.css';

export default function About() {
  const [activeTimeline, setActiveTimeline] = useState(3); // Default to current phase

  const timelineData = [
    {
      year: "2023 - 2024",
      phase: "Fundamentals",
      title: "Programming Foundations",
      description: "Began academic journey at Geethanjali College, building a solid foundation in computer science theory, algorithms, and core programming languages like C and Java."
    },
    {
      year: "Mid 2024",
      phase: "Web Dev",
      title: "Full-Stack Development",
      description: "Started building interactive web applications. Learned HTML, CSS, JavaScript, and developed Flask backends integrated with MySQL databases."
    },
    {
      year: "Late 2024",
      phase: "AI & ML",
      title: "Data & Machine Learning",
      description: "Dived into AI/ML specialization. Mastered data preprocessing, exploratory data analysis (EDA), regression, classification, and libraries like NumPy, Pandas, Scikit-learn."
    },
    {
      year: "2025 - Present",
      phase: "Real-World",
      title: "Internships & Deployments",
      description: "Joined Xylofy AI as a Data Analyst Intern. Participated in national-level hackathons like MSME 4.0 and Build-a-thon, deploying end-to-end full-stack and AI applications."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Discovery</span>
          <h2 className="section-title">About Me</h2>
        </div>

        {/* Content Grid */}
        <div className="grid-2 about-grid">
          <div className="about-left">
            <h3 className="about-heading">
              Engineering solutions at the intersection of AI/ML and software systems.
            </h3>
            <p className="about-paragraph">
              I'm a Computer Science student focused on Artificial Intelligence and Machine Learning, with a strong interest in software development and building real-world products. I enjoy turning ideas into functional applications, from AI/ML models and data analysis solutions to full-stack web platforms.
            </p>
            <p className="about-paragraph">
              My approach merges software engineering principles with data-driven insights. Whether structuring clean SQL databases, training predictive classifiers, or building interactive frontends, I strive for performance, aesthetics, and usability.
            </p>
          </div>

          <div className="about-right">
            {/* Stats Cards */}
            <div className="stats-container">
              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper">
                  <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <h4 className="stat-title">AI / ML</h4>
                <p className="stat-text">Machine Learning & Data Analysis</p>
              </div>

              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper">
                  <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                </div>
                <h4 className="stat-title">Full Stack</h4>
                <p className="stat-text">Frontend + Backend Development</p>
              </div>

              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper">
                  <svg className="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>
                </div>
                <h4 className="stat-title">Problem Solver</h4>
                <p className="stat-text">DSA & Competitive Programming</p>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Timeline Section */}
        <div className="timeline-container glass-panel">
          <h3 className="timeline-section-title">My Journey</h3>
          
          <div className="timeline-track-wrapper">
            <div className="timeline-line"></div>
            
            <div className="timeline-nodes">
              {timelineData.map((node, index) => (
                <div 
                  key={index} 
                  className={`timeline-node ${activeTimeline === index ? 'node-active' : ''}`}
                  onClick={() => setActiveTimeline(index)}
                  onMouseEnter={() => setActiveTimeline(index)}
                >
                  <div className="node-marker-outer">
                    <div className="node-marker"></div>
                  </div>
                  <span className="node-year">{node.year}</span>
                  <span className="node-phase">{node.phase}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-content-card animate-fade-in">
            <h4 className="timeline-content-title">
              {timelineData[activeTimeline].title}
            </h4>
            <p className="timeline-content-desc">
              {timelineData[activeTimeline].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
