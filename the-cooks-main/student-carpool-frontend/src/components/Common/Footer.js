import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/components/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CommUni</h3>
            <p>Making student carpooling safe and easy.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/about">About Us</Link>
            <Link to="/find-rides">Find Rides</Link>
            <Link to="/create-ride">Offer a Ride</Link>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <Link to="/emergency">Emergency</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CommUni. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;