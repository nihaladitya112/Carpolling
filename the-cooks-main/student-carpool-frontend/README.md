# 🚗 CommUni - Student Carpooling Platform (Frontend)

A hyper-local, multi-college carpooling platform prioritizing safety and cost-efficiency for student transportation.

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Environment Setup
1. Copy `.env.example` to `.env`
2. Add your Google Maps API key
3. Configure backend API URL

### Run Development Server
```bash
npm start
```
The app will open at `http://localhost:3000`

## 🏗️ Folder Structure

```
communi-frontend/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── Auth/       # Authentication components
│   │   ├── Dashboard/  # Dashboard components
│   │   ├── Rides/      # Ride-related components
│   │   ├── Safety/     # Safety features
│   │   ├── Profile/    # User profile components
│   │   └── Common/     # Reusable components
│   ├── pages/          # Page components
│   ├── styles/         # CSS files
│   ├── utils/          # Utility functions
│   ├── services/       # API services
│   ├── contexts/       # React contexts
│   └── assets/         # Images and icons
```

## 🔑 Key Features

- ✅ College Email Verification
- ✅ Ride Pooling / Carpooling
- ✅ Live Route Map Integration
- ✅ SOS & Live Location Sharing
- ✅ In-app Chat & Ratings
- ✅ Split Cost Calculator
- ✅ Dashboard with History
- ✅ Safety Features

## 🔌 Backend Integration

All API calls are configured in `src/services/api.js`. Update the `REACT_APP_API_URL` in `.env` to connect to your backend.

## 📱 Pages

- `/` - Landing page
- `/login` - Student login
- `/register` - New student registration
- `/verify-email` - Email verification
- `/dashboard` - Main dashboard
- `/find-rides` - Search available rides
- `/create-ride` - Post a new ride
- `/my-rides` - Ride history
- `/profile` - User profile
- `/emergency` - SOS page

## 🛡️ Safety Features

- College ID verification
- Live location tracking
- SOS/Panic button
- Driver/Student rating system
- Gender-based filters
- Verified vehicle info
- In-app complaint system

## 🎨 Styling

This project uses regular CSS (no Tailwind). All styles are in the `src/styles/` directory.

## 📦 Build for Production

```bash
npm run build
```

Creates optimized production build in the `build/` folder.
