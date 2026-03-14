import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="copyright">
          &copy; {new Date().getFullYear()} Unni Krishnan C G. All rights reserved.
        </p>
        <p className="tagline">
          Built with <span className="heart">❤</span> using React & Vite.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
