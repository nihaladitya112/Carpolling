import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="navbar-logo">
          <span className="logo-text">CommUni</span>
        </Link>

        {isAuthenticated && (
          <>
            <button 
              className="navbar-toggle" 
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
              <Link 
                to="/dashboard" 
                className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                to="/find-rides" 
                className={`navbar-link ${isActive('/find-rides') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Find Rides
              </Link>
              <Link 
                to="/create-ride" 
                className={`navbar-link ${isActive('/create-ride') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Create Ride
              </Link>
              <Link 
                to="/my-rides" 
                className={`navbar-link ${isActive('/my-rides') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                My Rides
              </Link>
              
              <div className="navbar-right">
                <Link 
                  to="/emergency" 
                  className="navbar-emergency-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  🚨 SOS
                </Link>
                
                <div className="navbar-user">
                  <Link to="/profile" onClick={() => setMenuOpen(false)}>
                    <div className="user-avatar">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  </Link>
                  <button onClick={handleLogout} className="navbar-logout">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {!isAuthenticated && (
          <div className="navbar-auth">
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
