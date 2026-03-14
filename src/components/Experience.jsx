import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Test Engineer',
      company: 'Testing Mavens',
      location: 'Kochi, India',
      duration: '09/2024 - Current',
      details: [
        'Developed a robust UI automation framework using Playwright and JavaScript for seamless test execution.',
        'Led KPMG project automation team to deliver quality solutions within established deadlines.',
        'Managed CI/CD pipelines and workflows with Git to enhance automation reliability and streamline deployments.',
        'Presented monthly business requirement analyses and automation roadmaps to stakeholders.',
        'Conducted code quality review meetings, enforcing standards and best practices, resulting in 30% fewer flaky tests.'
      ]
    },
    {
      role: 'Associate Test Engineer',
      company: 'Testing Mavens',
      location: 'Kochi, India',
      duration: '09/2022 - 01/2024',
      details: [
        'Developed scalable UI automation framework using WebDriverIO, Jasmine, and JavaScript.',
        'Enhanced software delivery quality and efficiency for Zipari project through effective automation strategies.',
        'Streamlined automation process to reduce manual intervention and accelerate release cycles.',
        'Executed automated validation for Excel and PDF documents, ensuring accuracy through dynamic data extraction.',
        'Applied expertise in waterfall and agile environments to integrate testing seamlessly into workflows.'
      ]
    },
    {
      role: 'QA Intern',
      company: 'Testing Mavens',
      location: 'Kochi, India',
      duration: '09/2022 - 11/2022',
      details: [
        'Completed training sessions to enhance technical skills for software testing.',
        'Conducted compatibility tests across multiple browsers, operating systems, and devices.',
        'Performed manual testing on web-based applications for functionality, usability and performance.',
        'Worked with Agile and Scrum methodologies to accomplish project milestones and meet demanding timelines.',
        'Reviewed product specifications and offered actionable feedback to improve testing processes.'
      ]
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <h2 className="section-title">Career Journey</h2>
      
      <div className="timeline-container">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <h4 className="timeline-company">{exp.company} <span className="timeline-location">| {exp.location}</span></h4>
                </div>
                <div className="timeline-duration">{exp.duration}</div>
              </div>
              <ul className="timeline-details">
                {exp.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
