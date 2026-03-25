import { VALIDATION } from './constants';

// Validate login form
export const validateLogin = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Invalid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate registration form
export const validateRegistration = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please use a valid email address';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    errors.password = `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`;
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  if (!formData.phone) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(formData.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number';
  }

  if (!formData.college || formData.college.trim().length < 3) {
    errors.college = 'College name is required';
  }

  if (!formData.gender) {
    errors.gender = 'Gender is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate ride creation form
export const validateRideCreation = (formData) => {
  const errors = {};

  if (!formData.from || formData.from.trim().length < 3) {
    errors.from = 'Starting point is required';
  }

  if (!formData.to || formData.to.trim().length < 3) {
    errors.to = 'Destination is required';
  }

  if (!formData.date) {
    errors.date = 'Date is required';
  } else {
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.date = 'Date cannot be in the past';
    }
  }

  if (!formData.time) {
    errors.time = 'Time is required';
  }

  if (!formData.vehicleType) {
    errors.vehicleType = 'Vehicle type is required';
  }

  if (!formData.vehicleNumber || formData.vehicleNumber.trim().length < 6) {
    errors.vehicleNumber = 'Valid vehicle number is required';
  }

  if (!formData.availableSeats) {
    errors.availableSeats = 'Available seats is required';
  } else {
    const seats = parseInt(formData.availableSeats);
    if (seats < VALIDATION.MIN_SEATS || seats > VALIDATION.MAX_SEATS) {
      errors.availableSeats = `Seats must be between ${VALIDATION.MIN_SEATS} and ${VALIDATION.MAX_SEATS}`;
    }
  }

  if (!formData.costPerPerson) {
    errors.costPerPerson = 'Cost per person is required';
  } else if (parseFloat(formData.costPerPerson) < 0) {
    errors.costPerPerson = 'Cost cannot be negative';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Helper: Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Helper: Validate college email (must end with .edu or .ac.xx)
export const isValidCollegeEmail = (email) => {
  const collegeEmailRegex = /^[^\s@]+@[^\s@]+\.(edu|ac\.[a-z]{2})$/i;
  return collegeEmailRegex.test(email);
};

// Helper: Validate phone number
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

// Helper: Validate vehicle number (basic)
export const isValidVehicleNumber = (vehicleNumber) => {
  return vehicleNumber && vehicleNumber.trim().length >= 6;
};
