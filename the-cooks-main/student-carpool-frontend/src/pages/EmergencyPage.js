import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { emergencyAPI } from '../services/api';
import Alert from '../components/Common/Alert';
import Modal from '../components/Common/Modal';
import '../styles/pages/EmergencyPage.css';

const EmergencyPage = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [alert, setAlert] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    relationship: '',
  });

  useEffect(() => {
    fetchEmergencyContacts();
  }, []);

  const fetchEmergencyContacts = async () => {
    try {
      const response = await emergencyAPI.getEmergencyContacts();
      setContacts(response.data.contacts || []);
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
    }
  };

  const handleSOSClick = async () => {
    if (window.confirm('🚨 EMERGENCY ALERT!\n\nThis will notify your emergency contacts and local authorities with your current location.\n\nPress OK to confirm.')) {
      setSosActive(true);
      
      try {
        // Get current location
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            
            await emergencyAPI.triggerSOS({
              location: { latitude, longitude },
              message: 'EMERGENCY: User triggered SOS alert',
            });
            
            setAlert({ 
              type: 'warning', 
              message: '🚨 SOS Alert sent! Emergency contacts notified.' 
            });
          },
          (error) => {
            console.error('Location error:', error);
            setAlert({ 
              type: 'error', 
              message: 'Could not get your location. Please enable location services.' 
            });
          }
        );
      } catch (error) {
        setAlert({ 
          type: 'error', 
          message: 'Failed to send SOS alert. Please call emergency services directly.' 
        });
      }
      
      setTimeout(() => setSosActive(false), 5000);
    }
  };

  const handleAddContact = async (e) => {
    e.preventDefault();
    
    if (!newContact.name || !newContact.phone || !newContact.relationship) {
      setAlert({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    try {
      await emergencyAPI.addEmergencyContact(newContact);
      setAlert({ type: 'success', message: 'Emergency contact added successfully' });
      setShowAddModal(false);
      setNewContact({ name: '', phone: '', relationship: '' });
      fetchEmergencyContacts();
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to add contact' 
      });
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (window.confirm('Remove this emergency contact?')) {
      try {
        await emergencyAPI.deleteEmergencyContact(contactId);
        setAlert({ type: 'success', message: 'Contact removed' });
        fetchEmergencyContacts();
      } catch (error) {
        setAlert({ type: 'error', message: 'Failed to remove contact' });
      }
    }
  };

  return (
    <div className="emergency-page">
      <div className="emergency-container">
        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        {/* SOS Section */}
        <div className="sos-section">
          <div className="sos-header">
            <h1>🚨 Emergency Services</h1>
            <p>Your safety is our top priority</p>
          </div>

          <div className="sos-main">
            <button 
              onClick={handleSOSClick} 
              className={`sos-button ${sosActive ? 'active' : ''}`}
              disabled={sosActive}
            >
              {sosActive ? (
                <>
                  <div className="sos-pulse"></div>
                  <span className="sos-text">ALERT SENT!</span>
                </>
              ) : (
                <>
                  <span className="sos-icon">🚨</span>
                  <span className="sos-text">SOS</span>
                </>
              )}
            </button>
            
            <div className="sos-info">
              <h3>Press in Emergency</h3>
              <p>This will instantly alert your emergency contacts and share your live location</p>
            </div>
          </div>

          <div className="emergency-numbers">
            <div className="emergency-number-card">
              <span className="number-icon">🚓</span>
              <div>
                <p>Police</p>
                <a href="tel:100" className="emergency-link">100</a>
              </div>
            </div>
            <div className="emergency-number-card">
              <span className="number-icon">🚑</span>
              <div>
                <p>Ambulance</p>
                <a href="tel:108" className="emergency-link">108</a>
              </div>
            </div>
            <div className="emergency-number-card">
              <span className="number-icon">👮</span>
              <div>
                <p>Women Helpline</p>
                <a href="tel:1091" className="emergency-link">1091</a>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="contacts-section">
          <div className="contacts-header">
            <h2>Emergency Contacts</h2>
            <button 
              onClick={() => setShowAddModal(true)} 
              className="btn-primary"
            >
              + Add Contact
            </button>
          </div>

          {contacts.length > 0 ? (
            <div className="contacts-grid">
              {contacts.map((contact) => (
                <div key={contact._id} className="contact-card">
                  <div className="contact-avatar">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="contact-info">
                    <h3>{contact.name}</h3>
                    <p className="contact-phone">📞 {contact.phone}</p>
                    <p className="contact-relationship">{contact.relationship}</p>
                  </div>
                  <button 
                    onClick={() => handleDeleteContact(contact._id)}
                    className="contact-delete"
                    aria-label="Delete contact"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-contacts">
              <p>No emergency contacts added yet</p>
              <button 
                onClick={() => setShowAddModal(true)} 
                className="btn-primary"
              >
                Add Your First Contact
              </button>
            </div>
          )}
        </div>

        {/* Safety Tips */}
        <div className="safety-tips">
          <h2>🛡️ Safety Guidelines</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <span className="tip-number">1</span>
              <h3>Verify Before Boarding</h3>
              <p>Always verify vehicle number and driver details before entering</p>
            </div>
            <div className="tip-card">
              <span className="tip-number">2</span>
              <h3>Share Your Location</h3>
              <p>Keep your emergency contacts updated about your journey</p>
            </div>
            <div className="tip-card">
              <span className="tip-number">3</span>
              <h3>Trust Your Instincts</h3>
              <p>If something feels wrong, don't hesitate to cancel the ride</p>
            </div>
            <div className="tip-card">
              <span className="tip-number">4</span>
              <h3>Use SOS if Needed</h3>
              <p>Don't wait in actual emergencies - press SOS immediately</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Contact Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Emergency Contact"
      >
        <form onSubmit={handleAddContact} className="add-contact-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              value={newContact.name}
              onChange={(e) => setNewContact({...newContact, name: e.target.value})}
              placeholder="Contact Name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              value={newContact.phone}
              onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
              placeholder="9876543210"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="relationship">Relationship *</label>
            <select
              id="relationship"
              value={newContact.relationship}
              onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
              required
            >
              <option value="">Select Relationship</option>
              <option value="parent">Parent</option>
              <option value="sibling">Sibling</option>
              <option value="friend">Friend</option>
              <option value="roommate">Roommate</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="modal-actions">
            <button 
              type="button" 
              onClick={() => setShowAddModal(false)}
              className="btn-outline"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Contact
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EmergencyPage;
