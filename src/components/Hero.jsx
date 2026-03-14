import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h3 className="hero-greeting">Hello, I'm</h3>
        <h1 className="hero-name">Unni Krishnan</h1>
        <h2 className="hero-role gradient-text">QA Automation Engineer</h2>
        <p className="hero-description">
          Detail-oriented Test Engineer specializing in designing and developing robust UI automation frameworks. ensuring continuous delivery and elevating QA practices.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="geometric-shape">
          {/* A simple placeholder geometric design representing automation/tech */}
          <div className="gear-icon">⚙️</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
