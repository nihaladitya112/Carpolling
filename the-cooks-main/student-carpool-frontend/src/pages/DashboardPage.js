import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useRide } from '../contexts/RideContext';
import Loader from '../components/Common/Loader';
import '../styles/pages/DashboardPage.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faCarSide,
  faCalendar,
  faCheckCircle,
  faCoins,
  faSearch,
  faClipboardList,
  faUser,
  faMapMarkerAlt,
  faBullseye,
  faClock,
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons';

const DashboardPage = () => {
  const { user } = useAuth();
  const { getUserRides } = useRide();
  const [stats, setStats] = useState({
    totalRides: 0,
    upcomingRides: 0,
    completedRides: 0,
    moneySaved: 0,
  });
  const [recentRides, setRecentRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    const result = await getUserRides();
    
    if (result.success) {
      const rides = result.rides || [];
      setRecentRides(rides.slice(0, 3));
      
      // Calculate stats
      const now = new Date();
      const upcoming = rides.filter(r => new Date(r.date) > now);
      const completed = rides.filter(r => r.status === 'completed');
      const saved = completed.reduce((sum, r) => sum + (r.costPerPerson || 0), 0);
      
      setStats({
        totalRides: rides.length,
        upcomingRides: upcoming.length,
        completedRides: completed.length,
        moneySaved: saved,
      });
    }
    
    setLoading(false);
  };

  if (loading) {
    return <Loader message="Loading dashboard..." />;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Welcome Section */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p>Here's your carpooling activity</p>
          </div>
          <Link to="/create-ride" className="btn-primary">
            <FontAwesomeIcon icon={faPlus} /> Create New Ride
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCarSide} />
            </div>
            <div className="stat-info">
              <h3>{stats.totalRides}</h3>
              <p>Total Rides</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCalendar} />
            </div>
            <div className="stat-info">
              <h3>{stats.upcomingRides}</h3>
              <p>Upcoming Rides</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCheckCircle} />
            </div>
            <div className="stat-info">
              <h3>{stats.completedRides}</h3>
              <p>Completed</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCoins} />
            </div>
            <div className="stat-info">
              <h3>₹{stats.moneySaved}</h3>
              <p>Money Saved</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/find-rides" className="action-card">
              <span className="action-icon"><FontAwesomeIcon icon={faSearch} /></span>
              <h3>Find Rides</h3>
              <p>Search for available rides</p>
            </Link>

            <Link to="/create-ride" className="action-card">
              <span className="action-icon"><FontAwesomeIcon icon={faPlus} /></span>
              <h3>Create Ride</h3>
              <p>Offer a ride to others</p>
            </Link>

            <Link to="/my-rides" className="action-card">
              <span className="action-icon"><FontAwesomeIcon icon={faClipboardList} /></span>
              <h3>My Rides</h3>
              <p>View all your rides</p>
            </Link>

            <Link to="/profile" className="action-card">
              <span className="action-icon"><FontAwesomeIcon icon={faUser} /></span>
              <h3>Profile</h3>
              <p>Update your information</p>
            </Link>
          </div>
        </div>

        {/* Recent Rides */}
        <div className="recent-rides">
          <div className="section-header">
            <h2>Recent Rides</h2>
            <Link to="/my-rides" className="view-all">View All →</Link>
          </div>

          {recentRides.length > 0 ? (
            <div className="rides-list">
              {recentRides.map((ride) => (
                <Link to={`/ride/${ride._id}`} key={ride._id} className="ride-item">
                  <div className="ride-route">
                    <div className="ride-location">
                      <span className="location-icon"><FontAwesomeIcon icon={faMapMarkerAlt} /></span>
                      <div>
                        <p className="location-label">From</p>
                        <p className="location-name">{ride.from}</p>
                      </div>
                    </div>
                    <div className="route-arrow">→</div>
                    <div className="ride-location">
                      <span className="location-icon"><FontAwesomeIcon icon={faBullseye} /></span>
                      <div>
                        <p className="location-label">To</p>
                        <p className="location-name">{ride.to}</p>
                      </div>
                    </div>
                  </div>
                  <div className="ride-details">
                    <span className="ride-date">
                      <FontAwesomeIcon icon={faCalendar} /> {new Date(ride.date).toLocaleDateString()}
                    </span>
                    <span className="ride-time">
                      <FontAwesomeIcon icon={faClock} /> {ride.time}
                    </span>
                    <span className="ride-price">
                      <FontAwesomeIcon icon={faCoins} /> ₹{ride.costPerPerson}
                    </span>
                    <span className={`ride-status status-${ride.status}`}>
                      {ride.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No rides yet</p>
              <Link to="/find-rides" className="btn-secondary">
                Find Your First Ride
              </Link>
            </div>
          )}
        </div>

        {/* Safety Reminder */}
        <div className="safety-reminder">
          <div className="reminder-icon"><FontAwesomeIcon icon={faShieldAlt} /></div>
          <div className="reminder-content">
            <h3>Safety First!</h3>
            <p>Always verify your co-riders and share your live location with emergency contacts</p>
          </div>
          <Link to="/emergency" className="btn-outline">
            Setup Emergency Contacts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
