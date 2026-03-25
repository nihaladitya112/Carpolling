// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    VERIFY: '/auth/verify-email',
    PROFILE: '/auth/profile',
  },
  RIDES: {
    ALL: '/rides',
    CREATE: '/rides',
    SEARCH: '/rides/search',
    MY_RIDES: '/rides/user/my-rides',
  },
  EMERGENCY: {
    SOS: '/emergency/sos',
    CONTACTS: '/emergency/contacts',
  },
};

// Ride statuses
export const RIDE_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  SCHEDULED: 'scheduled',
};

// Vehicle types
export const VEHICLE_TYPES = {
  CAR: 'car',
  BIKE: 'bike',
  AUTO: 'auto',
  VAN: 'van',
};

// Gender preferences
export const GENDER_PREFERENCES = {
  ANY: 'any',
  MALE: 'male',
  FEMALE: 'female',
};

// Emergency contact relationships
export const RELATIONSHIPS = {
  PARENT: 'parent',
  SIBLING: 'sibling',
  FRIEND: 'friend',
  ROOMMATE: 'roommate',
  OTHER: 'other',
};

// Socket events
export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_RIDE_CHAT: 'join-ride-chat',
  LEAVE_RIDE_CHAT: 'leave-ride-chat',
  SEND_MESSAGE: 'send-message',
  NEW_MESSAGE: 'new-message',
  LOCATION_UPDATE: 'location-update',
  SOS_ALERT: 'sos-alert',
};

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
};

// Date and time formats
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  API: 'YYYY-MM-DD',
};

export const TIME_FORMATS = {
  DISPLAY: 'hh:mm A',
  API: 'HH:mm',
};

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  PHONE_LENGTH: 10,
  MAX_SEATS: 6,
  MIN_SEATS: 1,
};

// Default values
export const DEFAULTS = {
  ITEMS_PER_PAGE: 10,
  RATING: 5.0,
  SEARCH_RADIUS: 10, // km
};
