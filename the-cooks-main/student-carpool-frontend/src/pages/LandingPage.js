import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/pages/LandingPage.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCarAlt,
  faUserCheck,
  faCoins,
  faShieldAlt,
  faMapMarkerAlt,
  faComments,
  faStar,
  faIdCardAlt,
  faCheckCircle,
  faLocationArrow,
  faUniversity
} from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faTwitter, faLinkedinIn, faGooglePlay, faApple } from '@fortawesome/free-brands-svg-icons';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated, navigate]);

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Smart, Secure & Connected <br />
            <span className="highlight">CommUni</span>
          </h1>
          <p className="hero-subtitle">Connect with verified college students for daily commutes. Share rides, split costs, and travel safely together.</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn-primary btn-large">Get Started Free</Link>
            <Link to="/login" className="btn-secondary btn-large">Sign In</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="feature-cards">
            <div className="feature-card"><div className="feature-icon"><FontAwesomeIcon icon={faCarAlt} /></div><h3>Share Rides</h3><p>Save money and meet fellow students.</p></div>
            <div className="feature-card"><div className="feature-icon"><FontAwesomeIcon icon={faUserCheck} /></div><h3>Verified Students</h3><p>College ID verification for safety and trust.</p></div>
            <div className="feature-card"><div className="feature-icon"><FontAwesomeIcon icon={faCoins} /></div><h3>Split Costs</h3><p>Fair fares so everyone saves.</p></div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="safety-section">
        <h2 className="section-title">Your Safety is Our Priority</h2>
        <div className="safety-grid">
          <div className="safety-item"><div className="safety-icon"><FontAwesomeIcon icon={faIdCardAlt} /></div><h3>College ID Verification</h3><p>Only verified students from registered colleges can join</p><div className="safety-tip"><FontAwesomeIcon icon={faCheckCircle} /><span>100% Student Verified</span></div></div>
          <div className="safety-item"><div className="safety-icon"><FontAwesomeIcon icon={faLocationArrow} /></div><h3>Live Location Sharing</h3><p>Share your journey with trusted emergency contacts</p><div className="safety-tip"><FontAwesomeIcon icon={faShieldAlt} /><span>Real-time Tracking</span></div></div>
          <div className="safety-item"><div className="safety-icon"><FontAwesomeIcon icon={faShieldAlt} className="icon-sos" /></div><h3>Emergency SOS Button</h3><p>One-tap emergency alert to local authorities and contacts</p><div className="safety-tip"><FontAwesomeIcon icon={faShieldAlt} /><span>24/7 Emergency Support</span></div></div>
          <div className="safety-item"><div className="safety-icon"><FontAwesomeIcon icon={faStar} className="icon-rating" /></div><h3>Driver Ratings & Reviews</h3><p>Community-driven accountability through ratings</p><div className="safety-tip"><FontAwesomeIcon icon={faCheckCircle} /><span>Verified Reviews</span></div></div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step"><div className="step-number">1</div><h3>Sign Up</h3><p>Register with your college email ID</p></div>
          <div className="step-arrow">→</div>
          <div className="step"><div className="step-number">2</div><h3>Verify</h3><p>Complete email verification</p></div>
          <div className="step-arrow">→</div>
          <div className="step"><div className="step-number">3</div><h3>Find or Create</h3><p>Search rides or create your own</p></div>
          <div className="step-arrow">→</div>
          <div className="step"><div className="step-number">4</div><h3>Ride Safe</h3><p>Travel together safely</p></div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of students already carpooling safely</p>
        <Link to="/register" className="btn-primary btn-large">Create Free Account</Link>
      </section>

    </div>
  );
};

export default LandingPage;
