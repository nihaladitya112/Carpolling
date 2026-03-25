import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRide } from '../contexts/RideContext';
import Alert from '../components/Common/Alert';
import '../styles/pages/CreateRidePage.css';

const CreateRidePage = () => {
  const navigate = useNavigate();
  const { createRide } = useRide();
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    availableSeats: 1,
    vehicleType: 'car',
    vehicleNumber: '',
    costPerPerson: '',
    genderPreference: 'any',
    description: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.from || !formData.to || !formData.date || !formData.time) {
      setError('Please fill in all required fields');
      return false;
    }

    if (formData.availableSeats < 1 || formData.availableSeats > 6) {
      setError('Available seats must be between 1 and 6');
      return false;
    }

    if (formData.costPerPerson < 0) {
      setError('Cost per person cannot be negative');
      return false;
    }

    const selectedDate = new Date(formData.date + 'T' + formData.time);
    if (selectedDate < new Date()) {
      setError('Cannot create a ride in the past');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    const result = await createRide(formData);

    if (result.success) {
      navigate('/my-rides');
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="create-ride-page">
      <div className="create-ride-container">
        <div className="page-header">
          <h1>Create a New Ride</h1>
          <p>Share your journey and help fellow students save money</p>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError('')} />}

        <form onSubmit={handleSubmit} className="create-ride-form">
          {/* Route Information */}
          <div className="form-section">
            <h2>📍 Route Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="from">From (Starting Point) *</label>
                <input
                  type="text"
                  id="from"
                  name="from"
                  value={formData.from}
                  onChange={handleChange}
                  placeholder="e.g., ABC College"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="to">To (Destination) *</label>
                <input
                  type="text"
                  id="to"
                  name="to"
                  value={formData.to}
                  onChange={handleChange}
                  placeholder="e.g., XYZ Mall"
                  required
                />
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="form-section">
            <h2>📅 Schedule</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Time *</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="form-section">
            <h2>🚗 Vehicle Details</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="vehicleType">Vehicle Type *</label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  required
                >
                  <option value="car">Car</option>
                  <option value="bike">Bike</option>
                  <option value="auto">Auto</option>
                  <option value="van">Van</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="vehicleNumber">Vehicle Number *</label>
                <input
                  type="text"
                  id="vehicleNumber"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={handleChange}
                  placeholder="e.g., KA01AB1234"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="availableSeats">Available Seats *</label>
                <input
                  type="number"
                  id="availableSeats"
                  name="availableSeats"
                  value={formData.availableSeats}
                  onChange={handleChange}
                  min="1"
                  max="6"
                  required
                />
              </div>
            </div>
          </div>

          {/* Ride Preferences */}
          <div className="form-section">
            <h2>⚙️ Ride Preferences</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="costPerPerson">Cost per Person (₹) *</label>
                <input
                  type="number"
                  id="costPerPerson"
                  name="costPerPerson"
                  value={formData.costPerPerson}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="genderPreference">Gender Preference</label>
                <select
                  id="genderPreference"
                  name="genderPreference"
                  value={formData.genderPreference}
                  onChange={handleChange}
                >
                  <option value="any">Any</option>
                  <option value="male">Male Only</option>
                  <option value="female">Female Only</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Additional Information (Optional)</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Any additional details about the ride..."
                rows="4"
              ></textarea>
            </div>
          </div>

          {/* Safety Notice */}
          <div className="safety-notice">
            <div className="notice-icon">🛡️</div>
            <div className="notice-content">
              <h3>Safety Reminder</h3>
              <p>Please ensure your vehicle details are accurate and always verify your co-riders before starting the journey.</p>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              onClick={() => navigate('/dashboard')} 
              className="btn-outline"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Creating Ride...' : 'Create Ride'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRidePage;
