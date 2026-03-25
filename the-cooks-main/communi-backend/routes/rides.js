const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createRide,
  getAllRides,
  searchRides,
  getRideById,
  getUserRides,
  joinRide,
  leaveRide,
  updateRide,
  deleteRide
} = require('../controllers/rideController');

// All routes require authentication
router.use(protect);

// Ride CRUD
router.route('/')
  .get(getAllRides)
  .post(createRide);

router.get('/search', searchRides);
router.get('/user/my-rides', getUserRides);

router.route('/:id')
  .get(getRideById)
  .put(updateRide)
  .delete(deleteRide);

router.post('/:id/join', joinRide);
router.post('/:id/leave', leaveRide);

module.exports = router;
