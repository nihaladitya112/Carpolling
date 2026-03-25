import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRide } from '../contexts/RideContext';
import { useAuth } from '../contexts/AuthContext';
import Loader from '../components/Common/Loader';
import Alert from '../components/Common/Alert';
import Modal from '../components/Common/Modal';
import '../styles/pages/RideDetailsPage.css';

const RideDetailsPage = () => {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getRideDetails, joinRide, leaveRide } = useRide();
  
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchRideDetails();
  }, [rideId]);

  const fetchRideDetails = async () => {
    setLoading(true);
    const result = await getRideDetails(rideId);
    if (result.success) {
      setRide(result.ride);
    } else {
      setAlert({ type: 'error', message: 'Failed to load ride details' });
    }
    setLoading(false);
  };

  const handleJoinRide = async () => {
    setActionLoading(true);
    const result = await joinRide(rideId);
    
    if (result.success) {
      setAlert({ type: 'success', message: 'Successfully joined the ride!' });
      setShowJoinModal(false);
      fetchRideDetails();
    } else {
      setAlert({ type: 'error', message: result.error });
    }
    
    setActionLoading(false);
  };

  const handleLeaveRide = async () => {
    if (window.confirm('Are you sure you want to leave this ride?')) {
      setActionLoading(true);
      const result = await leaveRide(rideId);
      
      if (result.success) {
        setAlert({ type: 'success', message: 'You have left the ride' });
        fetchRideDetails();
      } else {
        setAlert({ type: 'error', message: result.error });
      }
      
      setActionLoading(false);
    }
  };

  const isRideCreator = ride?.driver?._id === user?._id;
  const hasJoined = ride?.passengers?.some(p => p._id === user?._id);
  const canJoin = !isRideCreator && !hasJoined && ride?.availableSeats > 0;

  if (loading) {
    return <Loader message="Loading ride details..." />;
  }

  if (!ride) {
    return (
      <div className="ride-details-page">
        <div className="error-container">
          <h2>Ride not found</h2>
          <Link to="/find-rides" className="btn-primary">Find Rides</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ride-details-page">
      <div className="ride-details-container">
        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        {/* Header */}
        <div className="ride-header">
          <button onClick={() => navigate(-1)} className="back-button">
            ← Back
          </button>
          <span className={`ride-status-badge status-${ride.status}`}>
            {ride.status}
          </span>
        </div>

        {/* Route Information */}
        <div className="ride-route-section">
          <h1>Ride Details</h1>
          <div className="route-display">
            <div className="route-point-large">
              <span className="route-icon-large">📍</span>
              <div>
                <p className="route-label">Starting Point</p>
                <h2>{ride.from}</h2>
              </div>
            </div>
            <div className="route-line-large"></div>
            <div className="route-point-large">
              <span className="route-icon-large">🎯</span>
              <div>
                <p className="route-label">Destination</p>
                <h2>{ride.to}</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="ride-content">
          {/* Main Details */}
          <div className="ride-main">
            {/* Schedule */}
            <div className="detail-card">
              <h3>📅 Schedule</h3>
              <div className="detail-grid">
                <div className="detail-item-large">
                  <span className="detail-label">Date</span>
                  <span className="detail-value">
                    {new Date(ride.date).toLocaleDateString('en-IN', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="detail-item-large">
                  <span className="detail-label">Time</span>
                  <span className="detail-value">{ride.time}</span>
                </div>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="detail-card">
              <h3>🚗 Vehicle Information</h3>
              <div className="detail-grid">
                <div className="detail-item-large">
                  <span className="detail-label">Vehicle Type</span>
                  <span className="detail-value">{ride.vehicleType || 'Car'}</span>
                </div>
                <div className="detail-item-large">
                  <span className="detail-label">Vehicle Number</span>
                  <span className="detail-value">{ride.vehicleNumber}</span>
                </div>
                <div className="detail-item-large">
                  <span className="detail-label">Available Seats</span>
                  <span className="detail-value">{ride.availableSeats}</span>
                </div>
                <div className="detail-item-large">
                  <span className="detail-label">Cost per Person</span>
                  <span className="detail-value price">₹{ride.costPerPerson}</span>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            {ride.description && (
              <div className="detail-card">
                <h3>ℹ️ Additional Information</h3>
                <p className="ride-description">{ride.description}</p>
              </div>
            )}

            {/* Passengers */}
            {ride.passengers && ride.passengers.length > 0 && (
              <div className="detail-card">
                <h3>👥 Passengers ({ride.passengers.length})</h3>
                <div className="passengers-list">
                  {ride.passengers.map((passenger) => (
                    <div key={passenger._id} className="passenger-item">
                      <div className="passenger-avatar">
                        {passenger.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="passenger-info">
                        <p className="passenger-name">{passenger.name}</p>
                        <p className="passenger-college">{passenger.college}</p>
                      </div>
                      <span className="passenger-rating">⭐ {passenger.rating || '5.0'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="ride-sidebar">
            {/* Driver Info */}
            <div className="driver-card">
              <h3>Driver Information</h3>
              <div className="driver-profile">
                <div className="driver-avatar-large">
                  {ride.driver?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="driver-details">
                  <h4>{ride.driver?.name}</h4>
                  <p className="driver-college">{ride.driver?.college}</p>
                  <div className="driver-rating">
                    <span>⭐ {ride.driver?.rating || '5.0'}</span>
                    <span className="rating-count">({ride.driver?.totalRides || 0} rides)</span>
                  </div>
                  <p className="driver-phone">📞 {ride.driver?.phone}</p>
                </div>
              </div>
              
              {ride.genderPreference && ride.genderPreference !== 'any' && (
                <div className="preference-badge">
                  {ride.genderPreference} riders only
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="action-card">
              {canJoin && (
                <button 
                  onClick={() => setShowJoinModal(true)} 
                  className="btn-primary btn-full"
                  disabled={actionLoading}
                >
                  Join This Ride
                </button>
              )}
              
              {hasJoined && (
                <>
                  <Link to={`/chat/${rideId}`} className="btn-primary btn-full">
                    💬 Open Chat
                  </Link>
                  <button 
                    onClick={handleLeaveRide} 
                    className="btn-outline btn-full"
                    disabled={actionLoading}
                  >
                    Leave Ride
                  </button>
                </>
              )}
              
              {isRideCreator && (
                <Link to={`/chat/${rideId}`} className="btn-primary btn-full">
                  💬 Manage Ride
                </Link>
              )}
            </div>

            {/* Safety Info */}
            <div className="safety-card">
              <h4>🛡️ Safety Tips</h4>
              <ul>
                <li>Verify driver details before boarding</li>
                <li>Share your live location with contacts</li>
                <li>Use the SOS button in emergencies</li>
                <li>Rate your co-riders after the trip</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Join Confirmation Modal */}
      <Modal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        title="Confirm Join Ride"
      >
        <div className="join-modal-content">
          <p>You are about to join this ride:</p>
          <div className="join-summary">
            <p><strong>From:</strong> {ride.from}</p>
            <p><strong>To:</strong> {ride.to}</p>
            <p><strong>Date:</strong> {new Date(ride.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {ride.time}</p>
            <p><strong>Cost:</strong> ₹{ride.costPerPerson}</p>
          </div>
          <p className="join-warning">
            Please ensure you can commit to this ride. The driver will be notified.
          </p>
          <div className="modal-actions">
            <button 
              onClick={() => setShowJoinModal(false)} 
              className="btn-outline"
            >
              Cancel
            </button>
            <button 
              onClick={handleJoinRide} 
              className="btn-primary"
              disabled={actionLoading}
            >
              {actionLoading ? 'Joining...' : 'Confirm Join'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default RideDetailsPage;
