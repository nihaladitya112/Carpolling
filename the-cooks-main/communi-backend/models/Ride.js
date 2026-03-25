const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  from: {
    type: String,
    required: [true, 'Starting point is required'],
    trim: true
  },
  to: {
    type: String,
    required: [true, 'Destination is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  time: {
    type: String,
    required: [true, 'Time is required']
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['car', 'bike', 'auto', 'van'],
    default: 'car'
  },
  vehicleNumber: {
    type: String,
    required: [true, 'Vehicle number is required'],
    trim: true,
    uppercase: true
  },
  availableSeats: {
    type: Number,
    required: [true, 'Available seats is required'],
    min: 1,
    max: 6
  },
  costPerPerson: {
    type: Number,
    required: [true, 'Cost per person is required'],
    min: 0
  },
  genderPreference: {
    type: String,
    enum: ['any', 'male', 'female'],
    default: 'any'
  },
  description: {
    type: String,
    maxlength: 500
  },
  passengers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  requests: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
    },
    requestedAt: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['scheduled', 'active', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  startLocation: {
    latitude: Number,
    longitude: Number
  },
  endLocation: {
    latitude: Number,
    longitude: Number
  },
  currentLocation: {
    latitude: Number,
    longitude: Number
  },
  isActive: {
    type: Boolean,
    default: true
  },
  completedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for search performance
rideSchema.index({ from: 1, to: 1, date: 1 });
rideSchema.index({ driver: 1, status: 1 });
rideSchema.index({ passengers: 1 });

// Virtual for checking if ride is full
rideSchema.virtual('isFull').get(function() {
  return this.passengers.length >= this.availableSeats;
});

// Method to add passenger
rideSchema.methods.addPassenger = function(userId) {
  if (this.passengers.length >= this.availableSeats) {
    throw new Error('Ride is full');
  }
  if (this.passengers.includes(userId)) {
    throw new Error('User already joined this ride');
  }
  this.passengers.push(userId);
  return this.save();
};

// Method to remove passenger
rideSchema.methods.removePassenger = function(userId) {
  this.passengers = this.passengers.filter(p => p.toString() !== userId.toString());
  return this.save();
};

module.exports = mongoose.model('Ride', rideSchema);
