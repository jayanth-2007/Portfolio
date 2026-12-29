import React from 'react';
import './Projects.css';

export default function Projects() {
  const projectsData = [
    {
      number: "01",
      title: "Vehicle Trouble Platform",
      description: "A full-stack vehicle assistance platform designed to connect customers with mechanics and services like breakdown assistance, refueling, and car washing.",
      image: "/project_vehicle_trouble.jpg",
      tags: ["Flask", "MySQL", "JavaScript", "Leaflet Maps", "REST APIs"],
      features: [
        "Customer & Mechanic portals with secure auth",
        "Location-based mechanic routing via maps",
        "Razorpay payment gateway integration",
        "Admin panel for complete service management"
      ],
      github: "https://github.com",
      demo: "https://example.com"
    },
    {
      number: "02",
      title: "EduNova — AI Learning Platform",
      description: "An interactive educational platform designed to make learning engaging through personalized tutoring, quizzes, vocabulary training, and gamification.",
      image: "/project_edunova.jpg",
      tags: ["Python", "Streamlit", "MySQL", "OpenAI API", "Machine Learning"],
      features: [
        "AI-powered personalized content generation",
        "Adaptive quiz recommending systems",
        "Student performance analytical dashboards",
        "OpenAI LLM prompt engineering integration"
      ],
      github: "https://github.com",
      demo: "https://example.com"
    },
    {
      number: "03",
      title: "Rocket Manufacturing Analytics",
      description: "A data warehousing and business intelligence platform designed to consolidate launch, cost, and manufacturing logs for aerospace missions.",
      image: "/project_rocket.jpg",
      tags: ["SQL", "Power BI", "Python", "Data Modeling"],
      features: [
        "Star schema data warehouse design",
        "Power BI executive KPI tracking dashboards",
        "Stage cost and efficiency analytics",
        "Automated data refresh workflows"
      ],
      github: "https://github.com",
      demo: null // Only GitHub available
    },
    {
      number: "04",
      title: "Digital Library System",
      description: "A secure digital library platform that enables readers to discover, subscribe to, and access digital books through a structured web application.",
      image: "/project_library.jpg",
      tags: ["Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      features: [
        "Secure user authentication & book management",
        "Subscription & rental workflow engines",
        "Admin PDF upload and reader controls",
        "Responsive, minimal reader dashboard"
      ],
      github: "https://github.com",
      demo: "https://example.com"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">Selected Work</h2>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <div key={idx} className="project-card glass-panel animate-fade-in-up">
              
              {/* Project Visual Image */}
              <div className="project-image-container">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-image"
                />
                <div className="project-overlay"></div>
                <span className="project-number">{project.number}</span>
              </div>

              {/* Project Details */}
              <div className="project-info">
                <h3 className="project-card-title">{project.title}</h3>
                
                <p className="project-card-desc">{project.description}</p>
                
                {/* Tech tags */}
                <div className="project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="project-tag">{tag}</span>
                  ))}
                </div>

                {/* Features List */}
                <ul className="project-features">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="project-feature-item">
                      <span className="feature-dot">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="project-actions">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary btn-project"
                  >
                    GitHub Code <span className="external-arrow">↗</span>
                  </a>
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary btn-project"
                    >
                      Live Demo <span className="arrow">→</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
