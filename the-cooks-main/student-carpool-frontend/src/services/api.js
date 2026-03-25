import axios from 'axios';

// Default to backend port 5002 (DEV). Override with REACT_APP_API_URL in .env if needed.
// The backend may auto-increment the port if 5001 is in use during development.
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  resendVerification: (email) => api.post('/auth/resend-verification', { email }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Ride APIs
export const rideAPI = {
  createRide: (data) => api.post('/rides', data),
  getAllRides: (params) => api.get('/rides', { params }),
  getRideById: (id) => api.get(`/rides/${id}`),
  updateRide: (id, data) => api.put(`/rides/${id}`, data),
  deleteRide: (id) => api.delete(`/rides/${id}`),
  joinRide: (id) => api.post(`/rides/${id}/join`),
  leaveRide: (id) => api.post(`/rides/${id}/leave`),
  getUserRides: () => api.get('/rides/user/my-rides'),
  searchRides: (params) => api.get('/rides/search', { params }),
  getRideRequests: (id) => api.get(`/rides/${id}/requests`),
  acceptRequest: (rideId, requestId) => api.post(`/rides/${rideId}/requests/${requestId}/accept`),
  rejectRequest: (rideId, requestId) => api.post(`/rides/${rideId}/requests/${requestId}/reject`),
};

// Rating APIs
export const ratingAPI = {
  rateUser: (userId, data) => api.post(`/ratings/user/${userId}`, data),
  getUserRatings: (userId) => api.get(`/ratings/user/${userId}`),
  rateRide: (rideId, data) => api.post(`/ratings/ride/${rideId}`, data),
};

// Emergency APIs
export const emergencyAPI = {
  triggerSOS: (data) => api.post('/emergency/sos', data),
  getEmergencyContacts: () => api.get('/emergency/contacts'),
  addEmergencyContact: (data) => api.post('/emergency/contacts', data),
  deleteEmergencyContact: (id) => api.delete(`/emergency/contacts/${id}`),
  reportIncident: (data) => api.post('/emergency/report', data),
};

// Chat APIs
export const chatAPI = {
  getMessages: (rideId) => api.get(`/chat/${rideId}/messages`),
  sendMessage: (rideId, data) => api.post(`/chat/${rideId}/messages`, data),
  getRideChats: () => api.get('/chat/my-chats'),
};

// Location APIs
export const locationAPI = {
  updateLocation: (data) => api.post('/location/update', data),
  getRideLocation: (rideId) => api.get(`/location/ride/${rideId}`),
  shareLocation: (data) => api.post('/location/share', data),
};

// Notification APIs
export const notificationAPI = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
};

export default api;
