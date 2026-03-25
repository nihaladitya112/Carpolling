import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useRide } from '../contexts/RideContext';
import Loader from '../components/Common/Loader';
import Alert from '../components/Common/Alert';
import '../styles/pages/FindRidesPage.css';

const FindRidesPage = () => {
  const { rides, loading, fetchRides, filters, updateFilters } = useRide();
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: '',
    genderPreference: 'any',
  });
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    handleSearch();
  }, []);

  const handleInputChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    
    updateFilters(searchParams);
    const result = await fetchRides(searchParams);
    
    if (!result.success) {
      setAlert({ type: 'error', message: result.error });
    } else if (result.rides.length === 0) {
      setAlert({ type: 'info', message: 'No rides found matching your criteria' });
    }
  };

  const handleReset = () => {
    setSearchParams({
      from: '',
      to: '',
      date: '',
      genderPreference: 'any',
    });
    setAlert(null);
  };

  return (
    <div className="find-rides-page">
      <div className="find-rides-container">
        <div className="page-header">
          <h1>Find Available Rides</h1>
          <p>Search for rides that match your route and schedule</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-inputs">
            <div className="form-group">
              <label htmlFor="from">📍 From</label>
              <input
                type="text"
                id="from"
                name="from"
                value={searchParams.from}
                onChange={handleInputChange}
                placeholder="Starting location"
              />
            </div>

            <div className="form-group">
              <label htmlFor="to">🎯 To</label>
              <input
                type="text"
                id="to"
                name="to"
                value={searchParams.to}
                onChange={handleInputChange}
                placeholder="Destination"
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">📅 Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={searchParams.date}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label htmlFor="genderPreference">👥 Gender Preference</label>
              <select
                id="genderPreference"
                name="genderPreference"
                value={searchParams.genderPreference}
                onChange={handleInputChange}
              >
                <option value="any">Any</option>
                <option value="male">Male Only</option>
                <option value="female">Female Only</option>
              </select>
            </div>
          </div>

          <div className="search-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              🔍 Search Rides
            </button>
            <button type="button" onClick={handleReset} className="btn-outline">
              Reset
            </button>
          </div>
        </form>

        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        {/* Results */}
        {loading ? (
          <Loader fullScreen={false} message="Searching for rides..." />
        ) : (
          <div className="rides-results">
            <div className="results-header">
              <h2>Available Rides ({rides.length})</h2>
            </div>

            {rides.length > 0 ? (
              <div className="rides-grid">
                {rides.map((ride) => (
                  <div key={ride._id} className="ride-card">
                    <div className="ride-card-header">
                      <div className="driver-info">
                        <div className="driver-avatar">
                          {ride.driver?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3>{ride.driver?.name}</h3>
                          <div className="driver-meta">
                            <span className="rating">⭐ {ride.driver?.rating || '5.0'}</span>
                            <span className="college">{ride.driver?.college}</span>
                          </div>
                        </div>
                      </div>
                      {ride.genderPreference && ride.genderPreference !== 'any' && (
                        <span className="gender-badge">{ride.genderPreference} only</span>
                      )}
                    </div>

                    <div className="ride-route-info">
                      <div className="route-point">
                        <span className="route-icon">📍</span>
                        <div>
                          <p className="route-label">From</p>
                          <p className="route-value">{ride.from}</p>
                        </div>
                      </div>
                      <div className="route-line"></div>
                      <div className="route-point">
                        <span className="route-icon">🎯</span>
                        <div>
                          <p className="route-label">To</p>
                          <p className="route-value">{ride.to}</p>
                        </div>
                      </div>
                    </div>

                    <div className="ride-card-details">
                      <div className="detail-item">
                        <span className="detail-icon">📅</span>
                        <span>{new Date(ride.date).toLocaleDateString()}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">⏰</span>
                        <span>{ride.time}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">🚗</span>
                        <span>{ride.vehicleType || 'Car'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">👥</span>
                        <span>{ride.availableSeats} seats</span>
                      </div>
                    </div>

                    <div className="ride-card-footer">
                      <div className="ride-price">
                        <span className="price-label">Cost per person</span>
                        <span className="price-value">₹{ride.costPerPerson}</span>
                      </div>
                      <Link to={`/ride/${ride._id}`} className="btn-primary btn-small">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-results">
                <div className="empty-icon">🔍</div>
                <h3>No rides found</h3>
                <p>Try adjusting your search criteria or create your own ride</p>
                <Link to="/create-ride" className="btn-primary">
                  Create a Ride
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FindRidesPage;
