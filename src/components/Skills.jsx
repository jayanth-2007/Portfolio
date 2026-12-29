import React, { useState } from 'react';
import './Skills.css';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillsData = [
    {
      category: 'programming',
      categoryName: 'Programming',
      skills: ['Python', 'Java', 'C', 'JavaScript', 'SQL']
    },
    {
      category: 'aiml',
      categoryName: 'AI / Machine Learning',
      skills: [
        'NumPy', 'Pandas', 'Scikit-learn', 'XGBoost', 
        'Matplotlib', 'Seaborn', 'Feature Engineering', 
        'Classification', 'Regression', 'Model Evaluation'
      ]
    },
    {
      category: 'web',
      categoryName: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Flask', 'REST APIs']
    },
    {
      category: 'tools',
      categoryName: 'Database & Tools',
      skills: ['MySQL', 'MongoDB', 'Firebase', 'Git', 'GitHub', 'Streamlit', 'VS Code']
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-title-wrapper flex-title">
          <div>
            <span className="section-subtitle">Capabilities</span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          
          {/* Filter Tabs */}
          <div className="skills-filter-container">
            <button 
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Skills
            </button>
            {skillsData.map((cat, idx) => (
              <button 
                key={idx}
                className={`filter-btn ${activeCategory === cat.category ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.category)}
              >
                {cat.categoryName.split(' ')[0]} {/* Short name */}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {skillsData
            .filter(cat => activeCategory === 'all' || activeCategory === cat.category)
            .map((cat, idx) => (
              <div key={idx} className="skills-card glass-panel animate-fade-in">
                <div className="skills-card-header">
                  <div className="indicator-dot"></div>
                  <h3 className="skills-category-title">{cat.categoryName}</h3>
                </div>
                <div className="skills-tags-container">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-tag">
                      <span className="skill-dot"></span>
                      <span className="skill-name">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
