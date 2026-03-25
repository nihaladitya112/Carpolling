const Ride = require('../models/Ride');
const User = require('../models/User');
const Chat = require('../models/Chat');

// @desc    Create new ride
// @route   POST /api/rides
// @access  Private
exports.createRide = async (req, res, next) => {
  try {
    const rideData = {
      ...req.body,
      driver: req.user._id
    };

    const ride = await Ride.create(rideData);
    await ride.populate('driver', 'name email college phone rating');

    // Create chat for this ride
    await Chat.create({
      ride: ride._id,
      participants: [req.user._id]
    });

    res.status(201).json({
      status: 'success',
      ride
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all rides
// @route   GET /api/rides
// @access  Private
exports.getAllRides = async (req, res, next) => {
  try {
    const rides = await Ride.find({ 
      status: { $in: ['scheduled', 'active'] },
      isActive: true,
      date: { $gte: new Date() }
    })
    .populate('driver', 'name email college phone rating')
    .populate('passengers', 'name email college rating')
    .sort({ date: 1, time: 1 });

    res.status(200).json({
      status: 'success',
      count: rides.length,
      rides
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search rides
// @route   GET /api/rides/search
// @access  Private
exports.searchRides = async (req, res, next) => {
  try {
    const { from, to, date, genderPreference, maxPrice } = req.query;

    const query = {
      status: { $in: ['scheduled', 'active'] },
      isActive: true
    };

    if (from) {
      query.from = { $regex: from, $options: 'i' };
    }

    if (to) {
      query.to = { $regex: to, $options: 'i' };
    }

    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: searchDate, $lt: nextDay };
    }

    if (genderPreference && genderPreference !== 'any') {
      query.genderPreference = { $in: [genderPreference, 'any'] };
    }

    if (maxPrice) {
      query.costPerPerson = { $lte: parseFloat(maxPrice) };
    }

    const rides = await Ride.find(query)
      .populate('driver', 'name email college phone rating gender')
      .populate('passengers', 'name college rating')
      .sort({ date: 1, time: 1 });

    res.status(200).json({
      status: 'success',
      count: rides.length,
      rides
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get ride by ID
// @route   GET /api/rides/:id
// @access  Private
exports.getRideById = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('driver', 'name email college phone rating gender totalRides')
      .populate('passengers', 'name email college rating gender')
      .populate('requests.user', 'name email college rating');

    if (!ride) {
      return res.status(404).json({
        status: 'error',
        message: 'Ride not found'
      });
    }

    res.status(200).json({
      status: 'success',
      ride
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's rides
// @route   GET /api/rides/user/my-rides
// @access  Private
exports.getUserRides = async (req, res, next) => {
  try {
    const rides = await Ride.find({
      $or: [
        { driver: req.user._id },
        { passengers: req.user._id }
      ]
    })
    .populate('driver', 'name email college phone rating')
    .populate('passengers', 'name college rating')
    .sort({ date: -1 });

    // Add isCreator field
    const ridesWithCreator = rides.map(ride => ({
      ...ride.toObject(),
      isCreator: ride.driver._id.toString() === req.user._id.toString()
    }));

    res.status(200).json({
      status: 'success',
      count: rides.length,
      rides: ridesWithCreator
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join a ride
// @route   POST /api/rides/:id/join
// @access  Private
exports.joinRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({
        status: 'error',
        message: 'Ride not found'
      });
    }

    // Check if user is the driver
    if (ride.driver.toString() === req.user._id.toString()) {
      return res.status(400).json({
        status: 'error',
        message: 'You cannot join your own ride'
      });
    }

    // Check if ride is full
    if (ride.passengers.length >= ride.availableSeats) {
      return res.status(400).json({
        status: 'error',
        message: 'Ride is full'
      });
    }

    // Check if already joined
    if (ride.passengers.includes(req.user._id)) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already joined this ride'
      });
    }

    // Add passenger
    ride.passengers.push(req.user._id);
    await ride.save();

    // Add to chat
    await Chat.findOneAndUpdate(
      { ride: ride._id },
      { $addToSet: { participants: req.user._id } }
    );

    // Notify via socket
    const io = req.app.get('io');
    io.to(`ride-${ride._id}`).emit('passenger-joined', {
      rideId: ride._id,
      passenger: req.user
    });

    res.status(200).json({
      status: 'success',
      message: 'Successfully joined the ride',
      ride
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave a ride
// @route   POST /api/rides/:id/leave
// @access  Private
exports.leaveRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({
        status: 'error',
        message: 'Ride not found'
      });
    }

    // Check if user is in passengers
    if (!ride.passengers.includes(req.user._id)) {
      return res.status(400).json({
        status: 'error',
        message: 'You are not part of this ride'
      });
    }

    // Remove passenger
    ride.passengers = ride.passengers.filter(
      p => p.toString() !== req.user._id.toString()
    );
    await ride.save();

    // Remove from chat
    await Chat.findOneAndUpdate(
      { ride: ride._id },
      { $pull: { participants: req.user._id } }
    );

    res.status(200).json({
      status: 'success',
      message: 'Successfully left the ride'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update ride
// @route   PUT /api/rides/:id
// @access  Private
exports.updateRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({
        status: 'error',
        message: 'Ride not found'
      });
    }

    // Check if user is the driver
    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this ride'
      });
    }

    const updatedRide = await Ride.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('driver passengers');

    res.status(200).json({
      status: 'success',
      ride: updatedRide
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete ride
// @route   DELETE /api/rides/:id
// @access  Private
exports.deleteRide = async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({
        status: 'error',
        message: 'Ride not found'
      });
    }

    // Check if user is the driver
    if (ride.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this ride'
      });
    }

    ride.isActive = false;
    ride.status = 'cancelled';
    await ride.save();

    res.status(200).json({
      status: 'success',
      message: 'Ride cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};
