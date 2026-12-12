import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <Link to="/" className="footer-logo-container">
            <Logo width={120} height={40} className="footer-logo" />
          </Link>
          <p>© 2026 Բոլոր իրավունքները պաշտպանված են:</p>
          <div className="socials">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
