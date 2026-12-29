import React from 'react';
import './Experience.css';

export default function Experience() {
  const experienceData = [
    {
      type: "work",
      title: "Data Analyst Intern",
      organization: "XYLOFY AI",
      duration: "28-Day Internship",
      description: [
        "Cleaned and transformed raw datasets using Python and Pandas, improving data accuracy and consistency for downstream analysis.",
        "Conducted exploratory data analysis (EDA) to identify trends, outliers, and correlations across structured business datasets.",
        "Built interactive dashboards and visualisations in Power BI to communicate key metrics to stakeholders.",
        "Assisted in preprocessing datasets for machine learning models, including handling missing values and feature scaling.",
        "Delivered actionable business insights from structured data, supporting data-driven decision-making."
      ]
    },
    {
      type: "achievement",
      title: "MSME-4.0 Hackathon Participant",
      organization: "National Hackathon",
      duration: "September 2024",
      description: [
        "Collaborated with a team to research and present an original tech-based idea.",
        "Designed and pitched the 'AI Career Guidance' web solution to a panel of judges."
      ]
    },
    {
      type: "achievement",
      title: "Build-a-thon Participant",
      organization: "Development Hackathon",
      duration: "August 2024",
      description: [
        "Designed a responsive platform and built the core concept using modern AI developer tools.",
        "Pitched the 'Vehicle Trouble' web solution roadside-assistance platform."
      ]
    },
    {
      type: "education",
      title: "Vaisheshika Poster Presentation",
      organization: "College Event",
      duration: "2025",
      description: [
        "Participated and presented scientific concepts/technical models during the annual academic symposium."
      ]
    },
    {
      type: "certification",
      title: "Academic Certifications",
      organization: "NPTEL & Udemy",
      duration: "Ongoing",
      description: [
        "Certified in Database Management Systems (NPTEL).",
        "Currently pursuing Machine Learning A-Z course (Udemy) - In Progress."
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Timeline</span>
          <h2 className="section-title">Experience & Journey</h2>
        </div>

        <div className="vertical-timeline">
          <div className="timeline-center-line"></div>

          {experienceData.map((item, idx) => (
            <div 
              key={idx} 
              className={`timeline-item ${idx % 2 === 0 ? 'timeline-left' : 'timeline-right'} animate-fade-in-up`}
            >
              <div className="timeline-dot-wrapper">
                <div className={`timeline-dot ${item.type}`}></div>
              </div>

              <div className="timeline-card glass-panel">
                <div className="timeline-card-header">
                  <span className="timeline-duration">{item.duration}</span>
                  <span className={`timeline-badge-type type-${item.type}`}>{item.type}</span>
                </div>

                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-org">{item.organization}</h4>

                <ul className="timeline-bullets">
                  {item.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="timeline-bullet-item">
                      <span className="bullet-dot">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
