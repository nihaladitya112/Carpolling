import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';
import Alert from '../components/Common/Alert';
import '../styles/pages/ProfilePage.css';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    college: user?.college || '',
    gender: user?.gender || '',
    bio: user?.bio || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);

    try {
      const response = await authAPI.updateProfile(formData);
      updateUser(response.data.user);
      setAlert({ type: 'success', message: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to update profile' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      phone: user?.phone || '',
      college: user?.college || '',
      gender: user?.gender || '',
      bio: user?.bio || '',
    });
    setIsEditing(false);
    setAlert(null);
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        <div className="profile-header">
          <div className="profile-avatar-large">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="profile-header-info">
            <h1>{user?.name}</h1>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-badges">
              <span className="badge badge-verified">✓ Verified Student</span>
              <span className="badge badge-rating">⭐ {user?.rating || '5.0'}</span>
            </div>
          </div>
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)} 
              className="btn-primary"
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className="profile-content">
          {/* Profile Information */}
          <div className="profile-section">
            <h2>Personal Information</h2>
            
            {isEditing ? (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="10"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="college">College Name</label>
                  <input
                    type="text"
                    id="college"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Bio (Optional)</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button 
                    type="button" 
                    onClick={handleCancel}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info">
                <div className="info-item">
                  <span className="info-label">📞 Phone</span>
                  <span className="info-value">{user?.phone}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">🎓 College</span>
                  <span className="info-value">{user?.college}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">👤 Gender</span>
                  <span className="info-value">{user?.gender}</span>
                </div>
                {user?.bio && (
                  <div className="info-item">
                    <span className="info-label">📝 Bio</span>
                    <span className="info-value">{user.bio}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="profile-section">
            <h2>Ride Statistics</h2>
            <div className="stats-grid-small">
              <div className="stat-item">
                <span className="stat-icon-small">🚗</span>
                <div>
                  <h3>{user?.totalRides || 0}</h3>
                  <p>Total Rides</p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon-small">⭐</span>
                <div>
                  <h3>{user?.rating || '5.0'}</h3>
                  <p>Rating</p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon-small">💰</span>
                <div>
                  <h3>₹{user?.moneySaved || 0}</h3>
                  <p>Saved</p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon-small">🌱</span>
                <div>
                  <h3>{user?.ecoPoints || 0}</h3>
                  <p>Eco Points</p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="profile-section">
            <h2>Account Settings</h2>
            <div className="settings-list">
              <div className="setting-item">
                <div>
                  <h3>Email Notifications</h3>
                  <p>Receive ride updates via email</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div>
                  <h3>Location Sharing</h3>
                  <p>Share location during rides</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div>
                  <h3>Show Profile in Search</h3>
                  <p>Allow others to see your profile</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
