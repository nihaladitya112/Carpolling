import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useRide } from '../contexts/RideContext';
import Loader from '../components/Common/Loader';
import '../styles/pages/MyRidesPage.css';

const MyRidesPage = () => {
  const { getUserRides } = useRide();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, upcoming, completed, created

  useEffect(() => {
    fetchRides();
  }, []);

  const fetchRides = async () => {
    setLoading(true);
    const result = await getUserRides();
    if (result.success) {
      setRides(result.rides || []);
    }
    setLoading(false);
  };

  const getFilteredRides = () => {
    const now = new Date();
    switch (filter) {
      case 'upcoming':
        return rides.filter(r => new Date(r.date) >= now && r.status !== 'completed');
      case 'completed':
        return rides.filter(r => r.status === 'completed');
      case 'created':
        return rides.filter(r => r.isCreator);
      default:
        return rides;
    }
  };

  const filteredRides = getFilteredRides();

  if (loading) {
    return <Loader message="Loading your rides..." />;
  }

  return (
    <div className="my-rides-page">
      <div className="my-rides-container">
        <div className="page-header">
          <h1>My Rides</h1>
          <p>Manage all your carpooling activities</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Rides ({rides.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button 
            className={`filter-tab ${filter === 'created' ? 'active' : ''}`}
            onClick={() => setFilter('created')}
          >
            Created by Me
          </button>
        </div>

        {/* Rides List */}
        {filteredRides.length > 0 ? (
          <div className="rides-list">
            {filteredRides.map((ride) => (
              <div key={ride._id} className="my-ride-card">
                <div className="ride-card-header">
                  <div className="ride-type-badge">
                    {ride.isCreator ? '🚗 Driver' : '🧑 Passenger'}
                  </div>
                  <span className={`ride-status status-${ride.status}`}>
                    {ride.status}
                  </span>
                </div>

                <div className="ride-route">
                  <div className="route-location">
                    <span className="location-icon">📍</span>
                    <div>
                      <p className="location-label">From</p>
                      <p className="location-value">{ride.from}</p>
                    </div>
                  </div>
                  <div className="route-arrow">→</div>
                  <div className="route-location">
                    <span className="location-icon">🎯</span>
                    <div>
                      <p className="location-label">To</p>
                      <p className="location-value">{ride.to}</p>
                    </div>
                  </div>
                </div>

                <div className="ride-info">
                  <div className="info-item">
                    <span className="info-icon">📅</span>
                    <span>{new Date(ride.date).toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">⏰</span>
                    <span>{ride.time}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🚗</span>
                    <span>{ride.vehicleType || 'Car'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">💰</span>
                    <span>₹{ride.costPerPerson}</span>
                  </div>
                  {!ride.isCreator && ride.driver && (
                    <div className="info-item">
                      <span className="info-icon">👤</span>
                      <span>{ride.driver.name}</span>
                    </div>
                  )}
                  {ride.isCreator && (
                    <div className="info-item">
                      <span className="info-icon">👥</span>
                      <span>{ride.passengers?.length || 0}/{ride.availableSeats} riders</span>
                    </div>
                  )}
                </div>

                <div className="ride-actions">
                  <Link to={`/ride/${ride._id}`} className="btn-outline btn-small">
                    View Details
                  </Link>
                  {ride.status === 'active' && (
                    <Link to={`/chat/${ride._id}`} className="btn-primary btn-small">
                      💬 Chat
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No rides found</h3>
            <p>
              {filter === 'all' && "You haven't joined or created any rides yet"}
              {filter === 'upcoming' && "No upcoming rides scheduled"}
              {filter === 'completed' && "No completed rides"}
              {filter === 'created' && "You haven't created any rides yet"}
            </p>
            <div className="empty-actions">
              <Link to="/find-rides" className="btn-primary">
                Find Rides
              </Link>
              <Link to="/create-ride" className="btn-outline">
                Create Ride
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRidesPage;
