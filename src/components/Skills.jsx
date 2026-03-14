import React from 'react';
import './Skills.css';

const Skills = () => {
  const featuredSkills = [
    { name: 'WebdriverIO', icon: '⚡' },
    { name: 'Playwright', icon: '🎭' }
  ];

  const coreSkills = [
    'JavaScript',
    'Test Automation',
    'Automation Framework',
    'API Testing',
    'Regression Testing',
    'CI/CD',
    'GitHub',
    'Agile Practices',
    'JIRA'
  ];

  const softSkills = [
    'Effort Estimation',
    'Problem Solving',
    'Bug Reporting',
    'Secure Coding'
  ];

  return (
    <section id="skills" className="section skills-section">
      <h2 className="section-title">My Arsenal</h2>
      
      <div className="skills-container">
        <div className="skills-category featured">
          <h3 className="category-title gradient-text">Featured Expertise</h3>
          <div className="skills-grid featured-grid">
            {featuredSkills.map((skill) => (
              <div key={skill.name} className="skill-card featured-card">
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
                <div className="skill-glow"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="other-skills-container">
          <div className="skills-category">
            <h3 className="category-title">Core Competencies</h3>
            <div className="tags-container">
              {coreSkills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skills-category">
            <h3 className="category-title">Professional Acumen</h3>
            <div className="tags-container alt-tags">
              {softSkills.map((skill) => (
                <span key={skill} className="skill-tag alt-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
