import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-container">
        <p className="contact-description">
          I'm currently open for new opportunities to leverage my automation skills and help teams achieve pristine code quality. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="contact-cards">
          <a href="mailto:unni.krishnan.ofcl@gmail.com" className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email Me</h3>
            <p className="contact-info">unni.krishnan.ofcl@gmail.com</p>
          </a>

          <a href="https://www.linkedin.com/in/unni-krishnan-c-g-62762a169/" target="_blank" rel="noopener noreferrer" className="contact-card">
            <div className="contact-icon">🔗</div>
            <h3>Connect on LinkedIn</h3>
            <p className="contact-info">Unni Krishnan C G</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
