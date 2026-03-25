# 🚀 Student Carpool Frontend - Complete Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download Here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git Bash** (for Windows) or Terminal (Mac/Linux)

## 🏗️ Project Setup

### Step 1: Create Project Structure

Open your terminal in `c:\Users\karth\OneDrive\Documents\the-cooks\` and run:

```bash
cd student-carpool-frontend
```

All files have been created for you!

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React & React DOM
- React Router DOM (navigation)
- Axios (API calls)
- Socket.io Client (real-time features)
- React Leaflet (maps)

### Step 3: Environment Configuration

1. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

2. Edit `.env` and add your configuration:

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

**Note:** Replace `your_google_maps_api_key_here` with your actual Google Maps API key.

### Step 4: Start Development Server

```bash
npm start
```

The app will open automatically at `http://localhost:3000`

## 📁 Project Structure

```
student-carpool-frontend/
├── public/                  # Static files
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/          # Reusable components
│   │   ├── Auth/           # Auth-related components
│   │   ├── Common/         # Common components (Navbar, Modal, etc.)
│   │   ├── Dashboard/      # Dashboard components
│   │   ├── Rides/          # Ride-related components
│   │   ├── Safety/         # Safety features
│   │   └── Profile/        # Profile components
│   ├── pages/              # Page components
│   │   ├── LandingPage.js
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── DashboardPage.js
│   │   ├── FindRidesPage.js
│   │   ├── CreateRidePage.js
│   │   ├── MyRidesPage.js
│   │   ├── RideDetailsPage.js
│   │   ├── ProfilePage.js
│   │   ├── EmergencyPage.js
│   │   └── ChatPage.js
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.js
│   │   ├── RideContext.js
│   │   └── SocketContext.js
│   ├── services/           # API services
│   │   └── api.js
│   ├── styles/             # CSS files
│   │   ├── components/     # Component styles
│   │   ├── pages/          # Page styles
│   │   ├── index.css       # Global styles
│   │   └── App.css
│   ├── utils/              # Utility functions
│   │   ├── constants.js
│   │   ├── formatters.js
│   │   └── validators.js
│   ├── App.js              # Main App component
│   └── index.js            # Entry point
├── .env                    # Environment variables
├── .env.example            # Environment template
├── .gitignore
├── package.json
└── README.md
```

## 🔗 Backend Integration

### API Configuration

All API calls are configured in `src/services/api.js`. The frontend expects the following endpoints:

#### Authentication APIs
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Email verification
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

#### Ride APIs
- `GET /api/rides` - Get all rides
- `POST /api/rides` - Create a ride
- `GET /api/rides/:id` - Get ride details
- `GET /api/rides/search` - Search rides
- `GET /api/rides/user/my-rides` - Get user's rides
- `POST /api/rides/:id/join` - Join a ride
- `POST /api/rides/:id/leave` - Leave a ride

#### Emergency APIs
- `POST /api/emergency/sos` - Trigger SOS alert
- `GET /api/emergency/contacts` - Get emergency contacts
- `POST /api/emergency/contacts` - Add emergency contact
- `DELETE /api/emergency/contacts/:id` - Delete emergency contact

#### Chat APIs
- `GET /api/chat/:rideId/messages` - Get chat messages
- `POST /api/chat/:rideId/messages` - Send message

### Socket.io Events

The frontend uses Socket.io for real-time features:
- `join-ride-chat` - Join a ride chat room
- `leave-ride-chat` - Leave a ride chat room
- `send-message` - Send a chat message
- `new-message` - Receive a new message
- `location-update` - Share location updates
- `sos-alert` - Emergency SOS alerts

## 🎨 Styling

This project uses **pure CSS** (no Tailwind CSS) with CSS variables for theming. All styles are in the `src/styles/` directory.

### Key CSS Files:
- `index.css` - Global styles and utilities
- `components/` - Component-specific styles
- `pages/` - Page-specific styles

### Customization:

Edit CSS variables in `src/styles/index.css`:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #10b981;
  --danger-color: #ef4444;
  /* ... more variables */
}
```

## 🚨 Features Implemented

### ✅ Authentication
- College email-based registration
- Email verification
- Secure login/logout
- Protected routes

### ✅ Ride Management
- Create rides
- Search and filter rides
- Join/leave rides
- Real-time ride updates
- Ride history

### ✅ Safety Features
- SOS button
- Emergency contacts management
- Live location sharing
- User ratings
- Gender-based filters

### ✅ Communication
- Real-time chat
- Socket.io integration
- Notifications

### ✅ User Profile
- Profile management
- Ride statistics
- Settings

## 🔧 Available Scripts

### `npm start`
Runs the app in development mode at http://localhost:3000

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deployment Options

1. **Netlify** (Recommended for Hackathon)
   - Connect your GitHub repo
   - Set build command: `npm run build`
   - Set publish directory: `build`

2. **Vercel**
   - Import from GitHub
   - Vercel auto-detects Create React App

3. **GitHub Pages**
   - Add `"homepage": "https://yourusername.github.io/repo-name"` to package.json
   - Install: `npm install --save gh-pages`
   - Add scripts: `"predeploy": "npm run build"`, `"deploy": "gh-pages -d build"`
   - Run: `npm run deploy`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📱 Testing

### Test User Flows:
1. **Registration** → Verify Email → Login
2. **Create Ride** → View on Find Rides
3. **Join Ride** → Open Chat
4. **Emergency** → Add Contact → Test SOS

## 🎯 Hackathon Tips

1. **Demo Flow:**
   - Start with landing page
   - Show registration with college email
   - Create a ride
   - Join a ride as different user
   - Demonstrate chat
   - Show SOS feature

2. **Presentation Points:**
   - College-only verified users
   - Real-time features
   - Safety-first approach
   - Cost-efficient solution
   - Mobile-responsive design

3. **Quick Fixes:**
   - Mock backend responses in API service if backend isn't ready
   - Use localStorage for demo data
   - Prepare backup slides/video

## 📞 Support

For issues or questions during development:
1. Check browser console for errors
2. Review API responses in Network tab
3. Verify environment variables
4. Check that backend is running

## 🎉 You're Ready!

Your frontend is complete and ready to connect to the backend. Good luck with your hackathon! 🚀
