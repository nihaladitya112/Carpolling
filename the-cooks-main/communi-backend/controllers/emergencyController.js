const EmergencyContact = require('../models/EmergencyContact');
const SOSAlert = require('../models/SOSAlert');
const { sendSOSNotification } = require('../utils/notifications');

// @desc    Trigger SOS alert
// @route   POST /api/emergency/sos
// @access  Private
exports.triggerSOS = async (req, res, next) => {
  try {
    const { location, rideId, message } = req.body;

    // Create SOS alert
    const sosAlert = await SOSAlert.create({
      user: req.user._id,
      ride: rideId,
      location,
      message: message || 'EMERGENCY: SOS Alert'
    });

    // Get emergency contacts
    const contacts = await EmergencyContact.find({ user: req.user._id });

    // Send notifications to contacts
    for (const contact of contacts) {
      try {
        await sendSOSNotification(contact, req.user, location);
        sosAlert.notifiedContacts.push(contact._id);
      } catch (error) {
        console.error('Failed to notify contact:', error);
      }
    }

    await sosAlert.save();

    // Emit socket event for real-time alert
    const io = req.app.get('io');
    io.emit('sos-alert', {
      user: req.user,
      location,
      timestamp: new Date()
    });

    res.status(201).json({
      status: 'success',
      message: 'SOS alert sent successfully',
      sosAlert,
      notifiedCount: sosAlert.notifiedContacts.length
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get emergency contacts
// @route   GET /api/emergency/contacts
// @access  Private
exports.getEmergencyContacts = async (req, res, next) => {
  try {
    const contacts = await EmergencyContact.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      count: contacts.length,
      contacts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add emergency contact
// @route   POST /api/emergency/contacts
// @access  Private
exports.addEmergencyContact = async (req, res, next) => {
  try {
    const { name, phone, relationship } = req.body;

    const contact = await EmergencyContact.create({
      user: req.user._id,
      name,
      phone,
      relationship
    });

    res.status(201).json({
      status: 'success',
      contact
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete emergency contact
// @route   DELETE /api/emergency/contacts/:id
// @access  Private
exports.deleteEmergencyContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact not found'
      });
    }

    await contact.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Report an incident
// @route   POST /api/emergency/report
// @access  Private
exports.reportIncident = async (req, res, next) => {
  try {
    const { rideId, description, severity } = req.body;

    // Here you can create an Incident model and save reports
    // For now, we'll just log it and send a success response

    console.log('Incident reported:', {
      user: req.user._id,
      rideId,
      description,
      severity,
      timestamp: new Date()
    });

    res.status(201).json({
      status: 'success',
      message: 'Incident reported successfully. Our team will review it.'
    });
  } catch (error) {
    next(error);
  }
};
