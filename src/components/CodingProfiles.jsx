import React from 'react';
import './CodingProfiles.css';

export default function CodingProfiles() {
  const profiles = [
    {
      name: "GitHub",
      description: "Projects & Open Source",
      meta: "4 Repositories • Active Commits",
      actionText: "Explore Repositories",
      url: "https://github.com",
      iconPath: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
    },
    {
      name: "LeetCode",
      description: "Problem Solving & DSA",
      meta: "Rating: 1358 • Algorithmic Practice",
      actionText: "View Profile",
      url: "https://leetcode.com",
      iconPath: "M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
    },
    {
      name: "CodeChef",
      description: "Competitive Programming",
      meta: "Division 4 • Rated Contests",
      actionText: "View Profile",
      url: "https://codechef.com",
      iconPath: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
    }
  ];

  return (
    <section id="coding-profiles" className="coding-profiles-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Platforms</span>
          <h2 className="section-title">Beyond the Portfolio</h2>
        </div>

        <div className="profiles-grid">
          {profiles.map((profile, idx) => (
            <div key={idx} className="profile-card glass-panel animate-fade-in-up">
              <div className="profile-card-header">
                <div className="profile-icon-wrapper">
                  <svg className="profile-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={profile.iconPath} />
                  </svg>
                </div>
                <div>
                  <h3 className="profile-name">{profile.name}</h3>
                  <span className="profile-meta">{profile.meta}</span>
                </div>
              </div>
              <p className="profile-desc">{profile.description}</p>
              <a 
                href={profile.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary btn-profile"
              >
                {profile.actionText} <span className="external-arrow">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
