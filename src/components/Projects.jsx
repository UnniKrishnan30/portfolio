import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Playwright E2E Master Suite',
      description: 'A comprehensive end-to-end testing framework utilizing Playwright and JavaScript. Features auto-retries, parallel execution, and detailed HTML reporting.',
      tags: ['Playwright', 'JavaScript', 'GitHub Actions'],
      icon: '🎭'
    },
    {
      title: 'WebDriverIO Scalable Framework',
      description: 'Robust UI automation framework built with WebDriverIO and Jasmine. Greatly reduced manual intervention and accelerated release cycles for the Zipari project.',
      tags: ['WebDriverIO', 'Jasmine', 'JavaScript'],
      icon: '⚡'
    },
    {
      title: 'Dynamic File Validator',
      description: 'Automated utility for extracting and validating dynamic data across Excel spreadsheets and PDF documents to ensure extreme accuracy in business operations.',
      tags: ['Data Extraction', 'PDF', 'Excel'],
      icon: '📄'
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">Automation Highlights</h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-icon">{project.icon}</div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="project-tag">{tag}</span>
              ))}
            </div>
            {/* Mock interaction buttons */}
            <div className="project-actions">
              <span className="action-link">View Details <span className="arrow">→</span></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
