const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Ride = require('../models/Ride');

// @desc    Rate a user
// @route   POST /api/ratings/user/:userId
// @access  Private
router.post('/user/:userId', protect, async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const userId = req.params.userId;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        status: 'error',
        message: 'Rating must be between 1 and 5'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    user.updateRating(rating);
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Rating submitted successfully',
      newRating: user.rating
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get user ratings
// @route   GET /api/ratings/user/:userId
// @access  Private
router.get('/user/:userId', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    res.status(200).json({
      status: 'success',
      rating: user.rating,
      totalRatings: user.totalRatings
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
