const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  triggerSOS,
  getEmergencyContacts,
  addEmergencyContact,
  deleteEmergencyContact,
  reportIncident
} = require('../controllers/emergencyController');

// All routes require authentication
router.use(protect);

router.post('/sos', triggerSOS);
router.post('/report', reportIncident);

router.route('/contacts')
  .get(getEmergencyContacts)
  .post(addEmergencyContact);

router.delete('/contacts/:id', deleteEmergencyContact);

module.exports = router;
