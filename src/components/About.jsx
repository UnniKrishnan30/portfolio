import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-content">
        <div className="about-text-container">
          <p className="about-text">
            Detail-oriented <span className="highlight">Test Engineer</span> with over 3+ years of experience designing and developing automation frameworks using <span className="highlight">Playwright</span> and <span className="highlight">WebdriverIO</span> for UI testing.
          </p>
          <p className="about-text">
            Experienced in integrating test suites into CI/CD pipelines with GitHub Actions, ensuring continuous delivery in Agile environments.
          </p>
          <p className="about-text">
            Skilled in defining test strategies, enhancing test coverage, and mentoring junior team members to elevate QA practices. My goal is to build reliable, scalable automation that catches bugs before they reach production.
          </p>
          
          <div className="about-stats">
            <div className="stat-card">
              <h3 className="stat-number">3+</h3>
              <p className="stat-label">Years of Experience</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Commitment to Quality</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">Agile</h3>
              <p className="stat-label">Delivery Focus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
